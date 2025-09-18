export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-900/70 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center z-50">
      <h1 className="text-2xl font-bold text-blue-500">Abhishek</h1>
      <div className="space-x-6">
        <a href="#home" className="hover:text-blue-400">Home</a>
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#skills" className="hover:text-blue-400">Skills</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>
    </nav>
  );
}
