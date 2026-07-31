const projects = [
   {
      title: "Project One",
      description: "",
      stack: "",
   },
   {
      title: "Project Two",
      description: "",
      stack: "",
   },
   {
      title: "Project Three",
      description: "",
      stack: "",
   },
   {
      title: "Project Four",
      description: "",
      stack: "",
   },
   {
      title: "Project Five",
      description: "",
      stack: "",
   },
   {
      title: "Project Six",
      description: "",
      stack: "",
   },
   {
      title: "Project Seven",
      description: "",
      stack: "",
   },
];

export default function Work() {
   return (
      <main className="px-6 py-16 max-w-3x1 mx-auto">
         <h1 className="text-3xl font-bold mb-8">My Work</h1>
         <div className="grid gap-6">
            {projects.map((project) => (
               <div key={project.title} className="border rounded-lg p-6">
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-gray-600 mt-2">{project.description}</p>
                  <p className="text-sm text-gray-400 mt-3">{project.stack}</p>
               </div>
            ))}
         </div>
      </main>
   );
}