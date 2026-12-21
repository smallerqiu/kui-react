import FormRoot from "./form";
import { createFormFieldComponent } from "./field-context";

const Form = Object.assign(FormRoot, { createField: createFormFieldComponent });
import FormItem from "./form-item";
export type { FormExpose, FormProps, FormSubmitEvent } from "./form";
export type { FormContextValue as FormContext } from "./form-context";
export type { FormItemProps } from "./form-item";
export type { FormRule, FormRules, FormValidateTrigger } from "./types";
export { Form, FormItem };
