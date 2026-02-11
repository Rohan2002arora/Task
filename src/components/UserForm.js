import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  CircularProgress,
  Paper,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

import DynamicField from "./DynamicField";
import { fieldConfig, initialValues } from "../config/fieldConfig";
import { validateForm, isFormValid } from "../utils/validate";

// handles both creating and editing users
// fields are rendered from fieldConfig so its easy to add new ones
function UserForm({ editingUser, onSubmit, onCancel, saving }) {
  const [formData, setFormData] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // fill form when user clicks edit on a row
  useEffect(() => {
    if (editingUser) {
      const filled = { ...initialValues };
      Object.keys(filled).forEach((k) => {
        if (editingUser[k] !== undefined) filled[k] = editingUser[k];
      });
      setFormData(filled);
      setFormErrors({});
      setHasSubmitted(false);
    } else {
      setFormData(initialValues);
      setFormErrors({});
      setHasSubmitted(false);
    }
  }, [editingUser]);

  const handleChange = useCallback(
    (name, value) => {
      setFormData((prev) => ({ ...prev, [name]: value }));
      // only do live validation after they tried submitting once
      if (hasSubmitted) {
        setFormErrors((prev) => {
          const cfg = fieldConfig.find((f) => f.name === name);
          return {
            ...prev,
            [name]: cfg?.validate ? cfg.validate(value) : "",
          };
        });
      }
    },
    [hasSubmitted],
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHasSubmitted(true);
    const errs = validateForm(formData);
    setFormErrors(errs);
    if (!isFormValid(errs)) return;

    await onSubmit(formData);

    // clear form after creating (not after editing)
    if (!editingUser) {
      setFormData(initialValues);
      setFormErrors({});
      setHasSubmitted(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" gutterBottom>
        {editingUser ? "Edit User" : "Add New User"}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2}>
          {fieldConfig.map((cfg) => (
            <DynamicField
              key={cfg.name}
              config={cfg}
              value={formData[cfg.name]}
              error={formErrors[cfg.name]}
              onChange={handleChange}
            />
          ))}
        </Grid>

        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={
              saving ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <SaveIcon />
              )
            }
            disabled={saving}
          >
            {editingUser ? "Update" : "Create"}
          </Button>

          {editingUser && (
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<CancelIcon />}
              onClick={onCancel}
              disabled={saving}
            >
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
}

export default UserForm;
