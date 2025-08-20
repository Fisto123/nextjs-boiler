"use client";

import { useRouter } from "next/navigation";
import { useEffect, type JSX } from "react";

export default function Home(): JSX.Element {
  // const token = false;
  // let page = "";
  // if (!token) {
  //   page = "/dashboard";
  // } else {
  //   page = "/account";
  // }
  //a
  const router = useRouter();
  useEffect(() => {
    router.push("/dashboard");
  }, [router]);

  return <></>;
}
