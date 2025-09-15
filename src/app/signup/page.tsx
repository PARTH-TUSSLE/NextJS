"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useRef } from "react";

export default function Signup() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);
  const router  =useRouter();

  const handleSignup = async () => {
    const username = usernameRef.current ? usernameRef.current.value : "";
    const password = passRef.current ? passRef.current.value : "";
    await axios.post("http://localhost:3000/api/v1/signup", {
      username,
      password,
    })

    router.push("/signin")
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="border p-4 m-4">
        <input ref={usernameRef} type="text" placeholder="Username" />
        <input ref={passRef} type="password" placeholder="Password" />
        <button onClick={handleSignup}>Signup</button>
      </div>
    </div>
  );
}
