import { db } from "@/firebase/firebaseConfig";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  serverTimestamp,
  where,
  WhereFilterOp,
} from "firebase/firestore";

// ✅ Define the FilterOption type here
type FilterOption = {
  field: string;
  op: WhereFilterOp;
  value: any;
};

// TypeScript function overloads for proper type inference
export function useFirestoreQuery<T>(
  key: string[],
  collectionName: string,
  options: {
    filters?: FilterOption[];
    orderByField?: string;
    orderDirection?: "asc" | "desc";
    limitTo?: number;
    returnSingle: true;
  }
): UseQueryResult<T | undefined>;

export function useFirestoreQuery<T>(
  key: string[],
  collectionName: string,
  options?: {
    filters?: FilterOption[];
    orderByField?: string;
    orderDirection?: "asc" | "desc";
    limitTo?: number;
    returnSingle?: false;
  }
): UseQueryResult<T[]>;

export function useFirestoreQuery<T>(
  key: string[],
  collectionName: string,
  options?: {
    filters?: FilterOption[];
    orderByField?: string;
    orderDirection?: "asc" | "desc";
    limitTo?: number;
    returnSingle?: boolean;
  }
) {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      const qRef = collection(db, collectionName);
      const constraints: QueryConstraint[] = [];

      // Add filters safely
      if (options?.filters?.length) {
        constraints.push(
          ...options.filters.map((f) => where(f.field, f.op, f.value))
        );
      }

      // Add ordering
      if (options?.orderByField) {
        constraints.push(
          orderBy(options.orderByField, options.orderDirection ?? "desc")
        );
      }

      // Add limit
      if (options?.limitTo) {
        constraints.push(limit(options.limitTo));
      }

      const q = query(qRef, ...constraints);
      const snapshot = await getDocs(q);
      const docs = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as T)
      );

      // Return single object or array based on returnSingle flag
      return options?.returnSingle ? docs[0] : docs;
    },
    staleTime: 1000 * 60,
  });
}

export async function addGoldPrice(price: number) {
  try {
    await addDoc(collection(db, "gold_prices"), {
      price,
      createdBy: null,
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    });
    console.log("Gold price added successfully!");
  } catch (error) {
    console.error("Error adding gold price:", error);
  }
}
