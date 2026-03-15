import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  MenuItem,
} from "@mui/material";
import LocalTaxiIcon from "@mui/icons-material/LocalTaxi";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import type { IUser } from "../interfaces/IUser";
import { useAuth } from "../Hooks/useAuth";
export default function Register() {
  const { register, loading } = useAuth();
  const [user, setUser] = useState<IUser>({
    cardId: "",
    name: "",
    direction: "",
    phone: "",
    email: "",
    password: "",
    role: "passenger",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [firebaseError, setFirebaseError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!user.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!user.cardId.trim()) newErrors.cardId = "La cédula es obligatoria";
    if (!user.direction.trim())
      newErrors.direction = "La dirección es obligatoria";
    if (!user.phone.trim()) newErrors.phone = "El teléfono es obligatorio";
    if (!user.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      newErrors.email = "Email inválido";
    }
    if (!user.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (user.password.length < 6) {
      newErrors.password = "La contraseña debe tener mínimo 6 caracteres";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async () => {
    setFirebaseError("");
    if (!validate()) return;
    try {
      await register(user.email, user.password ?? "", {
        cardId: user.cardId,
        name: user.name,
        direction: user.direction,
        phone: user.phone,
        role: user.role,
      });
      alert("Usuario creado 🚀");
      setUser({
        cardId: "",
        name: "",
        direction: "",
        phone: "",
        email: "",
        password: "",
        role: "passenger",
      });
      setErrors({});
    } catch (error: any) {
      switch (error.code) {
        case "auth/email-already-in-use":
          setFirebaseError("El email ya está registrado");
          break;
        case "auth/invalid-email":
          setFirebaseError("Email inválido");
          break;
        case "auth/weak-password":
          setFirebaseError("Contraseña muy débil");
          break;
        default:
          setFirebaseError("Error al crear usuario");
      }
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: 4,
      }}
    >
      <Paper
        sx={{
          width: { xs: "95%", sm: 420 },
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: 6,
        }}
      >
        {/* Taxi Stripe */}
        <Box
          sx={{
            height: 10,
            backgroundImage:
              "repeating-linear-gradient(90deg, #FFD300 0 12px, #000 12px 24px)",
          }}
        />
        <Box sx={{ p: 4 }}>
          {/* Header */}
          <Box display="flex" alignItems="center" gap={2} mb={2}>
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
              <Typography variant="h5" fontWeight={700}>
                CZ Taxi
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Crear cuenta
              </Typography>
            </Box>
          </Box>
          {/* Nombre */}
          <TextField
            label="Nombre"
            fullWidth
            margin="normal"
            value={user.name}
            error={!!errors.name}
            helperText={errors.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          {/* Cédula */}
          <TextField
            label="Cédula"
            fullWidth
            margin="normal"
            value={user.cardId}
            error={!!errors.cardId}
            helperText={errors.cardId}
            onChange={(e) => setUser({ ...user, cardId: e.target.value })}
          />
          {/* Dirección */}
          <TextField
            label="Dirección"
            fullWidth
            margin="normal"
            value={user.direction}
            error={!!errors.direction}
            helperText={errors.direction}
            onChange={(e) => setUser({ ...user, direction: e.target.value })}
          />
          {/* Teléfono */}
          <TextField
            label="Teléfono"
            fullWidth
            margin="normal"
            value={user.phone}
            error={!!errors.phone}
            helperText={errors.phone}
            onChange={(e) => setUser({ ...user, phone: e.target.value })}
          />
          {/* Rol */}
          <TextField
            select
            label="Tipo de usuario"
            fullWidth
            margin="normal"
            value={user.role}
            onChange={(e) =>
              setUser({
                ...user,
                role: e.target.value as "passenger" | "driver",
              })
            }
          >
            <MenuItem value="passenger"> Pasajero </MenuItem>
            <MenuItem value="driver"> Conductor </MenuItem>
          </TextField>
          {/* Email */}
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={user.email}
            error={!!errors.email}
            helperText={errors.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          {/* Password */}
          <TextField
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            value={user.password}
            error={!!errors.password}
            helperText={errors.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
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
          {/* Firebase Error */}
          {firebaseError && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {firebaseError}
            </Typography>
          )}
          {/* Button */}
          <Button
            variant="contained"
            fullWidth
            disabled={loading}
            onClick={handleSubmit}
            sx={{
              mt: 2,
              backgroundColor: "#000",
              color: "#FFD300",
              "&:hover": { backgroundColor: "#222" },
            }}
          >
            {loading ? "Creando..." : "Registrarse"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
