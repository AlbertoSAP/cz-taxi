import { equalTo, onValue, orderByChild, query, ref } from "firebase/database";
import { useEffect, useState } from "react";
import type { IUser } from "../interfaces/IUser";
import type { ISession } from "../interfaces/ISession";
import { database } from "../lib/firebase";
import { Container, Stack } from "@mui/material";
import ActiveDrivers from "./ActiveDrivers";

const Index = () => {
  const [activeSessions, setActiveSessions] = useState<ISession[]>([]);
  const [drivers, setDrivers] = useState<IUser[]>([]);

  useEffect(() => {
    // ---- SUSCRIPCIÓN A SESIONES ACTIVAS ----
    const sessionRef = ref(database, "session");

    const sessionQuery = query(
      sessionRef,
      orderByChild("status"),
      equalTo(true),
    );

    const unsubscribeSessions = onValue(sessionQuery, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setActiveSessions([]);
        return;
      }

      const sessions: ISession[] = Object.entries(data).map(
        ([user_id, value]) => ({
          user_id,
          ...(value as Omit<ISession, "user_id">),
        }),
      );

      setActiveSessions(sessions);
    });

    // ---- SUSCRIPCIÓN A USERS ----
    const usersRef = ref(database, "users");

    const unsubscribeUsers = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setDrivers([]);
        return;
      }

      const driversList: IUser[] = Object.entries(data).map(([uid, value]) => ({
        uid,
        ...(value as Omit<IUser, "uid">),
      }));

      setDrivers(driversList);
    });

    return () => {
      unsubscribeSessions();
      unsubscribeUsers();
    };
  }, []);

  // ---- JOIN ENTRE USERS Y SESIONES ----
  const activeDrivers = drivers.filter((driver) =>
    activeSessions.some(
      (session) =>
        session.user_id === driver.user_id && driver.role === "driver",
    ),
  );

  return (
    <Container>
      <Stack mt={4}>
        <ActiveDrivers drivers={activeDrivers} />
      </Stack>
    </Container>
  );
};

export default Index;
