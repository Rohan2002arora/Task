import React, { useState, useEffect, useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Alert,
  Snackbar,
  CssBaseline,
  ThemeProvider,
  createTheme,
  IconButton,
  Tooltip,
} from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import ConfirmDialog from "./components/ConfirmDialog";
import Loader from "./components/Loader";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./services/userService";

function App() {
  // state
  const [userList, setUserList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [currentEdit, setCurrentEdit] = useState(null);
  const [errMsg, setErrMsg] = useState("");
  const [userToDelete, setUserToDelete] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // theme setup
  const appTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#1976d2" },
      secondary: { main: "#9c27b0" },
    },
    typography: {
      fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    },
  });

  // fetch users from api
  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    const { data, error: err } = await fetchUsers();
    if (err) {
      setErrMsg(err);
      toast.error(`Failed to load users: ${err}`);
    } else {
      setUserList(data);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // handle create or update
  const handleFormSubmit = async (formVals) => {
    setIsSaving(true);
    if (currentEdit) {
      const { error: err } = await updateUser(currentEdit.id, {
        ...formVals,
        id: currentEdit.id,
      });
      if (err) {
        toast.error(`Update failed: ${err}`);
      } else {
        toast.success("User updated!");
        setCurrentEdit(null);
      }
    } else {
      const newUser = { ...formVals, id: uuidv4() };
      const { error: err } = await createUser(newUser);
      if (err) {
        toast.error(`Create failed: ${err}`);
      } else {
        toast.success("User created!");
      }
    }
    await loadUsers();
    setIsSaving(false);
  };

  // delete after user confirms
  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;
    setIsSaving(true);
    const { error: err } = await deleteUser(userToDelete);
    if (err) {
      toast.error(`Delete failed: ${err}`);
    } else {
      toast.success("User deleted!");
      if (currentEdit?.id === userToDelete) setCurrentEdit(null);
    }
    setUserToDelete(null);
    await loadUsers();
    setIsSaving(false);
  };

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <ToastContainer position="top-right" autoClose={3000} />

      {/* navbar */}
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <PeopleAltIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            User Management
          </Typography>
          <Tooltip title="Toggle theme">
            <IconButton color="inherit" onClick={() => setDarkMode((d) => !d)}>
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
        <Snackbar
          open={Boolean(errMsg)}
          autoHideDuration={6000}
          onClose={() => setErrMsg("")}
        >
          <Alert
            severity="error"
            variant="filled"
            onClose={() => setErrMsg("")}
          >
            {errMsg}
          </Alert>
        </Snackbar>

        <UserForm
          editingUser={currentEdit}
          onSubmit={handleFormSubmit}
          onCancel={() => setCurrentEdit(null)}
          saving={isSaving}
        />

        <Typography variant="h6" gutterBottom>
          Users ({userList.length})
        </Typography>

        {isLoading ? (
          <Loader rows={4} />
        ) : (
          <UserTable
            users={userList}
            onEdit={(user) => {
              setCurrentEdit(user);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onDelete={(id) => setUserToDelete(id)}
            loading={isLoading}
          />
        )}

        <ConfirmDialog
          open={Boolean(userToDelete)}
          title="Delete User"
          message="Are you sure you want to delete this user? This can't be undone."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setUserToDelete(null)}
        />

        <Box textAlign="center" mt={6} pb={2}>
          <Typography variant="body2" color="text.secondary">
            Built by Rohan Arora | React + MUI + JSON-Server
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
