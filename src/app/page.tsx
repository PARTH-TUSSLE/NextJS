

import Link from 'next/link';

export default function Home() {

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center">
      <h1 className="text-4xl ">Todo Application</h1>
      <div>
        <Link href="/signin">Signin to the Application</Link>
        <Link href="/signup">Signup to the Application</Link>
      </div>
    </div>
  );
}
