import { ref, update } from "firebase/database";
import { database } from "../lib/firebase";
import type { ISession } from "../interfaces/ISession";

export const updateSession = async (session: ISession) => {
  const sessionRef = ref(database, `session/${session.user_id}`);
  await update(sessionRef, {
    status: session.status,
  });
};
