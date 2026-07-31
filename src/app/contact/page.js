export default function Contact() {
   return (
     <main className="px-6 py-16 max-w-2xl mx-auto text-center">
       <h1 className="text-3xl font-bold mb-4">Get In Touch</h1>
       <p className="text-gray-600 mb-8">
         Open to remote roles and freelance work. Reach out below.
       </p>
       <div className="flex justify-center gap-6">
         <a href="mailto:sajegbemika74@gmail.com" className="underline">
           Email
         </a>
         <a href="https://github.com/simii49" className="underline">
           GitHub
         </a>
         <a href="https://linkedin.com/in/yourusername" className="underline">
           LinkedIn
         </a>
       </div>
     </main>
   );
 }