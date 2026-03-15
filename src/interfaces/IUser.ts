export interface IUser {
  user_id?: string;
  cardId: string;
  name: string;
  direction: string;
  phone: string;
  email: string;
  role: "passenger" | "driver";
  password?: string; // Solo para registro, no se almacena en la base de datos
}
