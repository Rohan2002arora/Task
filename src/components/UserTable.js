import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { fieldConfig } from "../config/fieldConfig";

// table columns come from fieldConfig so any new field shows up here too
function UserTable({ users, onEdit, onDelete, loading }) {
  if (loading) return null;

  if (!users.length) {
    return (
      <Box textAlign="center" py={6}>
        <Typography variant="h6" color="text.secondary">
          No users found. Add one above!
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table size="small">
        <TableHead>
          <TableRow sx={{ backgroundColor: "primary.main" }}>
            <TableCell sx={{ color: "#fff", fontWeight: 700 }}>#</TableCell>
            {fieldConfig.map((f) => (
              <TableCell key={f.name} sx={{ color: "#fff", fontWeight: 700 }}>
                {f.label}
              </TableCell>
            ))}
            <TableCell align="center" sx={{ color: "#fff", fontWeight: 700 }}>
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user, idx) => (
            <TableRow
              key={user.id}
              hover
              sx={{
                "&:nth-of-type(even)": { backgroundColor: "action.hover" },
              }}
            >
              <TableCell>
                <Chip label={idx + 1} size="small" />
              </TableCell>
              {fieldConfig.map((f) => (
                <TableCell key={f.name}>{user[f.name] ?? "—"}</TableCell>
              ))}
              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() => onEdit(user)}
                    size="small"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() => onDelete(user.id)}
                    size="small"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default UserTable;
