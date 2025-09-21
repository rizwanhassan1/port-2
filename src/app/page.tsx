import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-[80vh] gap-10 px-6">
      {/* Left Side - Profile Picture */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/1.jpg"
          alt="Profile Picture"
          width={280}
          height={280}
          className="rounded-full shadow-xl"
        />
      </div>

      {/* Right Side - Text */}
      <div className="flex-1 text-center md:text-left space-y-4">
        <h1 className="text-4xl font-bold">Hi, I am Rizwan Hassan 👋</h1>
        <p className="text-lg text-gray-700">
          I am a <span className="font-semibold text-blue-600">Web Developer</span> 
          who builds modern, responsive, and user-friendly websites using 
          <strong> Next.js, TypeScript, and Tailwind CSS</strong>.  
          I love turning ideas into beautiful digital experiences.
        </p>

      
      </div>
    </div>
  );
}
