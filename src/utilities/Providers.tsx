"use client";

import axios from "axios";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "../store";
import { Toaster } from "react-hot-toast";
import { type ReactNode, type JSX } from "react";
import { useAppSelector } from "../hooks/useAppSelector";

interface Props {
  children: ReactNode;
}
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export function QueryProvider({ children }: Props): JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
console.log(process.env.NODE_ENV, process.env.NEXT_PUBLIC_DEV_SERVER);

export function AxiosProvider({ children }: Props): JSX.Element {
  const { token } = useAppSelector((state) => state.auth);

  axios.defaults.baseURL =
    process.env.NODE_ENV === "development" ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? process.env.NEXT_PUBLIC_DEV_SERVER
      : process.env.NEXT_PUBLIC_PROD_SERVER;
  axios.defaults.headers.common.Authorization = token ? `Bearer ${token}` : "";
  axios.defaults.headers.post["Content-Type"] = "application/json";
  return <>{children}</>;
}

export function ReduxProvider({ children }: Props): JSX.Element {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          {children}
        </PersistGate>
      </Provider>
    </>
  );
}

export function ToastProvider(): JSX.Element {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{
        top: 20,
        right: 20,
      }}
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "12px",
          background: "#ffffff",
          color: "#374151",
          fontSize: "14px",
          fontWeight: "500",
          padding: "16px 20px",
          boxShadow:
            "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          border: "1px solid #e5e7eb",
          maxWidth: "400px",
          fontFamily: "var(--font-inter)",
        },
        success: {
          style: {
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "#ffffff",
            border: "1px solid #059669",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#10b981",
          },
        },
        error: {
          style: {
            background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            color: "#ffffff",
            border: "1px solid #dc2626",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#ef4444",
          },
        },
        loading: {
          style: {
            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
            color: "#ffffff",
            border: "1px solid #4f46e5",
          },
        },
      }}
    />
  );
}
