import { fieldConfig } from "../config/fieldConfig";

// runs every field's validate() and returns { fieldName: errorMsg } map
export function validateForm(values) {
  const errs = {};
  fieldConfig.forEach((f) => {
    const val = values[f.name] ?? "";
    errs[f.name] = f.validate ? f.validate(val) : "";
  });
  return errs;
}

// quick check - true if no errors
export function isFormValid(errs) {
  return Object.values(errs).every((e) => e === "");
}
