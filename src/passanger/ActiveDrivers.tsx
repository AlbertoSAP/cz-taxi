import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import LocalTaxiIcon from "@mui/icons-material/LocalTaxi";
import type { IUser } from "../interfaces/IUser";
import { useAuth } from "../Hooks/useAuth";
import ChatBox from "./ChatBox";
import { useState } from "react";

interface ActiveDriversProps {
  drivers: IUser[];
}

const ActiveDrivers = ({ drivers }: ActiveDriversProps) => {
  const { user } = useAuth();
  const [openChat, setOpenChat] = useState<{ driver: IUser } | null>(null);

  return (
    <Box>
      <Typography variant="h4" fontWeight={600}>
        Active Drivers
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Drivers currently online
      </Typography>
      {drivers.length === 0 && (
        <Typography color="text.secondary">
          No active drivers right now
        </Typography>
      )}
      <Stack spacing={2} mt={2}>
        {drivers.map((driver) => (
          <Card key={driver.user_id} elevation={3}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: "primary.main" }}>
                  <LocalTaxiIcon />
                </Avatar>
                <Box flex={1}>
                  <Typography fontWeight={600}>
                    {driver.name ?? "Unnamed driver"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {driver.email ?? "No email"}
                  </Typography>
                </Box>
                <Chip label="Online" color="success" size="small" />
                <Button
                  variant="contained"
                  color="info"
                  size="small"
                  sx={{ ml: 2 }}
                  onClick={() => setOpenChat({ driver })}
                >
                  Contactar
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
      {openChat && user && (
        <ChatBox
          driver={openChat.driver}
          passengerId={typeof user.uid === "string" ? user.uid : ""}
          onClose={() => setOpenChat(null)}
        />
      )}
    </Box>
  );
};

export default ActiveDrivers;
