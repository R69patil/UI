export type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export type ValidationRule = {
  notEmpty?: boolean;
  minLength?: number;
  maxLength?: number;
  isEmail?: boolean;
  isPassword?: boolean; // min 8 chars, at least 1 number
};

export type OptionItem = { id: string; label: string; value: string };

export type DerivedFieldConfig = {
  parentFieldIds: string[];
  // Expression referencing parent fields by their ids as variables.
  // Example: if parent is "dob", expression: "Math.floor((Date.now() - new Date(dob).getTime())/31557600000)"
  expression: string;
};

export type FieldSchema = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: string | number | boolean | null;
  validations?: ValidationRule;
  options?: OptionItem[]; // for select, radio, checkbox (multi is handled as boolean per item OR a separate 'checkbox' single)
  derived?: DerivedFieldConfig | null;
};

export type FormSchema = {
  id: string;
  name: string;
  createdAt: string;
  fields: FieldSchema[];
};
