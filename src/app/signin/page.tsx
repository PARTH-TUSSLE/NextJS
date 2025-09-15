"use client"

export default function Signin() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="border p-4 m-4">
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button onClick={() => {}}>Signin</button>
      </div>
    </div>
  );
  
}