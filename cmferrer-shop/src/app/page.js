import ContactForm from './components/ContactForm'


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 1. Header/Navigation */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 shadow-sm sticky top-0 z-[100] bg-white">
        <div className="flex items-center">
          <a href="#hero"  className="flex items-center">
            <img src="/Screenshot 2026-04-10 200709.png" alt="CMFerrerlogo" className="h-10 md:h-15 w-auto object-contain">
          </img>
          </a>
        </div>
        <div className="flex -tems-center space-x-1 md:space-x-4 font-bold text-[10px] md:text-sm uppercase tracking-tight md:tracking-white">
          <a href="#services" className=" text-yellow-500 hover:text-white hover:bg-blue-500 px-5 py-2 rounded-full transition-colors duration-300 font-bold">Services</a>
          <a href="#gallery " className="text-yellow-500 hover:text-white hover:bg-blue-500 px-5 py-2 rounded-full transition-colors duration-300 font-bold">Gallery</a>
          <a href="#contact" className="text-yellow-500 hover:text-white hover:bg-blue-500 px-5 py-2 rounded-full transition-colors duration-300 font-bold">Contact Us</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="hero" className="scroll-mt-20 relative h-[500px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=2070')] bg-cover bg-center"></div>
        <div className="relative z-10 text-center px-4">
          <h2 className="text-white text-5xl md:text-7xl font-black mb-4 italic uppercase text-yellow-400">CM FERRER</h2>
          <h2 className="text-4xl md:text-6xl font-black text-indigo-600 mb-3 italic uppercase">CALIBRATION SERVICES</h2>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light text-slate-300">
            Diesel Pump Injection and Calibration for heavy-duty diesel engines.
          </p>
        </div>
      </section>
      <section className="bg-indigo-900 py-12">

      {/*Statistics*/}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        <div>
          <p className="text-4xl font-black text-yellow-500">30+</p>
          <p className="text-xs uppercase tracking-widest font-medium opacity-70">Years Experience</p>
        </div>
        <div>
          <p className="text-4xl font-black text-yellow-500">5k+</p>
          <p className="text-xs uppercase tracking-widest font-medium opacity-70">Engines Tuned</p>
        </div>
        <div>
          <p className="text-4xl font-black text-yellow-500">100%</p>
          <p className="text-xs uppercase tracking-widest font-medium opacity-70">Genuine Parts</p>
        </div>
        <div>
          <p className="text-4xl font-black text-yellow-500">24hr</p>
          <p className="text-xs uppercase tracking-widest font-medium opacity-70">Quick Turnaround</p>
        </div>
      </div>
    </section>

      {/* 3. The "Advertisement" Info */}
  {/* The Parent Container */}
<section id="services" className="py-40 px-6 bg-slate-50">
  <div className="max-w-7xl mx-auto">
    
    {/* The Grid Header */}
    <div className="mb-12">
      <h2 className="text-3xl font-black text-indigo-900 uppercase">Our Specialized Services</h2>
      <div className="h-1 w-20 bg-yellow-500 mt-2"></div>
    </div>

    {/* The Actual Grid: 1 column on mobile, 3 columns on laptops */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* Card 1 */}
      <div className="group bg-white p-8 rounded-2xl shadow-md border-b-4 border-indigo-900 hover:shadow-xl transition-all hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out cursor-pointer">
        <h3 className="text-xl font-bold mb-4 italic">EUI Calibration</h3>
        <p className="text-slate-600 text-sm">Full diagnostic and precision tuning for electronic unit injectors.</p>
        <div className="mt-6 flex items-center text-blue-600 font-bold text-xs uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
          Learn More <span className="ml-2">→</span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="group bg-white p-8 rounded-2xl shadow-md border-b-4 border-indigo-900 hover:shadow-xl transition-all hover:shadow-2xl hover:-translate-y-3 transition-all duration-5oo ease-out cursor-pointer">
        <h3 className="text-xl font-bold mb-4 italic">Common Rail Repair</h3>
        <p className="text-slate-600 text-sm">Testing and repair for high-pressure diesel injection systems.</p>
        <div className="mt-6 flex items-center text-blue-600 font-bold text-xs uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
          Learn More <span className="ml-2">→</span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="group bg-white p-8 rounded-2xl shadow-md border-b-4 border-indigo-900 hover:shadow-xl transition-all hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out cursor-pointer">
        <h3 className="text-xl font-bold mb-4 italic">Turbo Cleaning</h3>
        <p className="text-slate-600 text-sm">Restoring boost pressure and efficiency for heavy-duty turbochargers.</p>
        <div className="mt-6 flex items-center text-blue-600 font-bold text-xs uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
          Learn More <span className="ml-2">→</span>
        </div>
      </div>

    </div>
  </div>
</section>
    {/* 5. Mini Gallery Section */}
      <section id="gallery" className="py-25 bg-white px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black text-indigo-900 uppercase italic">Inside the Shop</h2>
            <p className="text-slate-500 mt-2 text-yellow-400">Precision equipment for heavy-duty performance.</p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[300px]">
            
            {/* Large Main Image */}
            <div className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl group">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070" 
                alt="Main Calibration Bench" 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-bold uppercase tracking-widest text-sm">Main Testing Area</p>
              </div>
            </div>

            {/* Small Image 1 */}
            <div className="relative overflow-hidden rounded-3xl group">
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070" 
                alt="Injector Detail" 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Small Image 2 */}
            <div className="relative overflow-hidden rounded-3xl group">
              <img 
                src="https://images.unsplash.com/photo-1534229070861-84fbed72217a?q=80&w=2070" 
                alt="Tools" 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Wide Image bottom */}
            <div className="md:col-span-2 relative overflow-hidden rounded-3xl group">
              <img 
                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=1966" 
                alt="Engine Calibration" 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
            </div>

          </div>
        </div>
      </section>

      
{/* 4. Combined Contact & Visit Section */}
<section id="contact" className="py-25 bg-slate-50 px-6 border-t border-slate-200">
  <div className="max-w-7xl mx-auto">
    {/* The Main Grid: 2 columns on desktop */}
    <div className="grid lg:grid-cols-2 gap-16 items-start">
      
      {/* LEFT COLUMN: Visit Our Shop */}
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-black text-indigo-900 uppercase italic">Visit Our Shop</h2>
          <div className="h-1 w-20 bg-yellow-500 mt-2"></div>
        </div>
        
        <p className="text-slate-600 leading-relaxed">
          Conveniently located in Marilao, Bulacan. Our facility is equipped for large truck 
          access and heavy-duty engine unloading.
        </p>

        <div className="bg-white p-3 rounded-2xl shadow-sm border-l-4 border-yellow-500">
          <p className="font-bold text-indigo-900 text-sm uppercase tracking-wider mb-1">Address:</p>
          <p className="text-slate-700 font-medium">
            1C, Lucky Place Building, M. Villarica Rd, Sta.Risa 1, Marilao, 3019 Bulacan
          </p>
           {/* Business Hours Summary */}
        <div className="pt-6 border-t border-slate-200">
          <p className="text-xs font-black text-indigo-900 uppercase tracking-widest mb-2">Operating Hours</p>
          <p className="text-slate-600 font-medium"> Monday to Saturday | 7:00 AM — 3:00 PM</p>
        </div>
        </div>
        
        {/* Map Embed */}
        <div className="h-[200px] rounded-3xl overflow-hidden shadow-lg border-4 border-white relative group">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3857.56123456789!2d120.95!3d14.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQ1JzAwLjAiTiAxMjDCsDU3JzAwLjAiRQ!5e0!3m2!1sen!2sph!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <a 
          href="https://maps.google.com" 
          target="_blank" 
          className="inline-block bg-indigo-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition-all shadow-lg text-sm uppercase "
        >
          Open in Google Maps
        </a>
        
      </div>

      {/* RIGHT COLUMN: Get in Touch */}
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-black text-indigo-900 uppercase italic">Get in Touch</h2>
          <div className="h-1 w-20 bg-yellow-500 mt-2"></div>
        </div>
        
        <p className="leading-relaxed text-slate-600">
          We are ready to serve your fleet. Reach out to us through any of these platforms.
        </p>

        <div className="flex flex-col gap-4">
       
          <a href="tel:+639350815497" className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group">
            <div className="text-3xl group-hover:scale-110 transition-transform">📞</div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Globe</p>
              <p className="text-xl font-black text-indigo-900">0935-081-5497</p>
            </div>
          </a>
          <a href="tel:+639284819963" className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group">
            <div className="text-3xl group-hover:scale-110 transition-transform">📞</div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Smart</p>
              <p className="text-xl font-black text-indigo-900">0928-481-9963</p>
            </div>
          </a>

          {/* Viber Link */}
          <a href="viber://chat?number=%2B639163624300" className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group">
            <div className="text-3xl group-hover:scale-110 transition-transform">💬</div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Viber</p>
              <p className="text-xl font-black text-indigo-900">0916-362-4300</p>
            </div>
          </a>

          {/* Facebook Link */}
          <a
              href="https://www.facebook.com/p/CMFerrer-Calibration-Services-100064256074976/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group"
            
          className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group">
            <div className="text-3xl group-hover:scale-110 transition-transform">🔵</div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Facebook</p>
              <p className="text-xl font-black text-indigo-900">CM. Ferrer Calibration Services</p>
            </div>
          </a>
        </div>
      </div>
      <div className="lg:col-span-2  flex justify-center">
             <ContactForm />
           </div>
    </div>
  </div>
</section>

    
    </main>
  );
}