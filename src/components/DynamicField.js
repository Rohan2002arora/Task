import React from "react";
import { TextField, MenuItem, Grid } from "@mui/material";

// renders a single form field based on the config object passed in
// supports text, email, tel, date, select, textarea - defaults to text
function DynamicField({ config, value, error, onChange }) {
  const { name, label, type, required, gridSize = 6, options } = config;

  const baseProps = {
    fullWidth: true,
    size: "small",
    label,
    name,
    value: value ?? "",
    onChange: (e) => onChange(name, e.target.value),
    error: Boolean(error),
    helperText: error || " ",
    required,
    InputLabelProps: type === "date" ? { shrink: true } : undefined,
  };

  let input;

  switch (type) {
    case "select":
      input = (
        <TextField {...baseProps} select>
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {(options || []).map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>
      );
      break;

    case "textarea":
      input = <TextField {...baseProps} multiline minRows={3} />;
      break;

    case "date":
      input = <TextField {...baseProps} type="date" />;
      break;

    case "email":
      input = <TextField {...baseProps} type="email" />;
      break;

    case "tel":
      input = <TextField {...baseProps} type="tel" />;
      break;

    default:
      input = <TextField {...baseProps} type="text" />;
  }

  return (
    <Grid item xs={12} sm={gridSize}>
      {input}
    </Grid>
  );
}

export default React.memo(DynamicField);
