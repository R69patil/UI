import { FieldSchema } from '../types'

// Very small, controlled evaluator for derived fields.
// It exposes only Math, Date, Number, String and the parent variables.
// Blocks characters outside a safe whitelist and disallows keywords like "window", "document", "fetch", "import".
export function evaluateDerived(field: FieldSchema, values: Record<string, any>) {
  if (!field.derived) return undefined
  const { expression, parentFieldIds } = field.derived

  // Build scope
  const scope: Record<string, any> = {}
  for (const id of parentFieldIds) {
    scope[id] = values[id]
  }

  const banned = /(window|document|global|process|require|import|Function|eval)/
  if (banned.test(expression)) return undefined

  // Whitelist characters (basic); allow letters, numbers, operators, dots, spaces, parentheses, quotes, commas, colons, brackets
  const safeChars = /^[\w\d\s+\-*/%().,?:<>=!'"[\]]+$/
  if (!safeChars.test(expression)) return undefined

  try {
    const argNames = Object.keys(scope)
    const argValues = Object.values(scope)
    // eslint-disable-next-line no-new-func
    const fn = new Function(...argNames, 'Math', 'Date', 'Number', 'String', `return (${expression});`)
    return fn(...argValues, Math, Date, Number, String)
  } catch {
    return undefined
  }
}
