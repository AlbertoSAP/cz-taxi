import { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import LocalTaxiIcon from "@mui/icons-material/LocalTaxi";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useAuth } from "../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login, loading, user } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [firebaseError, setFirebaseError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Email inválido";
    }

    if (!password) {
      newErrors.password = "La contraseña es obligatoria";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setFirebaseError("");

    if (!validate()) return;

    try {
      await login(email, password);
      if (user?.role === "driver") {
        navigate("/driver");
      } else {
        navigate("/passenger");
      }
    } catch (error) {
      console.error(error);

      switch ((error as { code?: string })?.code) {
        case "auth/user-not-found":
          setFirebaseError("Usuario no encontrado");
          break;
        case "auth/wrong-password":
          setFirebaseError("Contraseña incorrecta");
          break;
        case "auth/invalid-email":
          setFirebaseError("Email inválido");
          break;
        default:
          setFirebaseError("Error al iniciar sesión");
      }
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="90vh"
    >
      <Paper
        sx={{
          width: { xs: "100%", sm: 400 },
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: 3,
        }}
      >
        <Box
          sx={{
            height: 10,
            backgroundImage:
              "repeating-linear-gradient(90deg, #FFD300 0 12px, #000 12px 24px)",
          }}
        />

        <Box sx={{ p: 4 }}>
          <Box display="flex" alignItems="center" gap={2} mb={1}>
            <Box
              sx={{
                width: 48,
                height: 48,
                bgcolor: "#FFD300",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LocalTaxiIcon sx={{ color: "#000" }} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                CZ Taxi
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Iniciar sesión
              </Typography>
            </Box>
          </Box>

          {/* Email */}
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={email}
            error={!!errors.email}
            helperText={errors.email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <TextField
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            value={password}
            error={!!errors.password}
            helperText={errors.password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((s) => !s)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Error Firebase */}
          {firebaseError && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {firebaseError}
            </Typography>
          )}

          {/* Botón */}
          <Button
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              mt: 2,
              backgroundColor: "#000",
              color: "#FFD300",
              "&:hover": { backgroundColor: "#222" },
            }}
            onClick={handleSubmit}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
