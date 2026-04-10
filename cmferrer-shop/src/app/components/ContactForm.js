'use client'

import { useState, useEffect } from 'react'

export default function ContactForm() {
  // 1. All states at the top
  const [isSuccess, setIsSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    issue: ''
  })

  // 2. Fix the hydration flicker
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e26e95d8-2bac-4b23-bf78-ad8d8c537d52",
          name: formData.name,
          phone: formData.phone,
          message: formData.issue,
        }),
      })

      // 3. Move 'result' definition inside here
      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        setFormData({ name: '', phone: '', issue: '' })
      } else {
        alert("Submission failed. Please check your key or connection.")
      }
    } catch (error) {
      alert("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Prevent hydration error by returning null if not mounted
  if (!mounted) return null

  // 4. Show success message if sent
  if (isSuccess) {
    return (
      <div className="text-center p-10 bg-white rounded-3xl shadow-lg border border-slate-100">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-black text-indigo-900 uppercase italic">Sent!</h3>
        <p className="text-slate-600 mt-2">We will get back to your fleet soon.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-6 text-indigo-900 font-bold underline"
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
      <div>
        <label className="block text-xs font-black uppercase tracking-widest text-indigo-900 mb-2">Full Name</label>
        <input 
          type="text" 
          required
          value={formData.name}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          placeholder="Juan Dela Cruz"
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-xs font-black uppercase tracking-widest text-indigo-900 mb-2">Phone Number</label>
        <input 
          type="tel" 
          required
          value={formData.phone}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          placeholder="0912 345 6789"
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-xs font-black uppercase tracking-widest text-indigo-900 mb-2">Engine/Injector Issue</label>
        <textarea 
          rows="4"
          required
          value={formData.issue}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          placeholder="Describe the problem (e.g., Black smoke, Hard starting)"
          onChange={(e) => setFormData({...formData, issue: e.target.value})}
        ></textarea>
      </div>

      <button 
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-900 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-all shadow-lg uppercase tracking-widest text-sm disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Submit Request"}
      </button>
    </form>
  )
}