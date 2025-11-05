"use server"
import { signIn, signOut } from "@/../auth";

export const login = async () => {
  await signIn("github", { redirectTo: "/hogayaaa" });
};
export const logout = async () => {
  await signOut({ redirectTo: "/" });
};
