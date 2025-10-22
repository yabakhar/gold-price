import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export const useFirestoreMutation = (
  collectionName: string,
  queryKey: (string | number)[]
) => {
  const queryClient = useQueryClient();

  // --- ADD ITEM ---
  const addItem = useMutation({
    mutationFn: async (data: any) => {
      await addDoc(collection(db, collectionName), data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (error) => {
      console.error("Error adding document:", error);
    },
  });

  // --- UPDATE ITEM ---
  const updateItem = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) =>
      await updateDoc(doc(db, collectionName, id), data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    onError: (error) => {
      console.error("Error updating document:", error);
    },
  });

  // --- DELETE ITEM ---
  const deleteItem = useMutation({
    mutationFn: async (id: string) =>
      await deleteDoc(doc(db, collectionName, id)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    onError: (error) => {
      console.error("Error deleting document:", error);
    },
  });

  return {
    addItem,
    updateItem,
    deleteItem,
  };
};
