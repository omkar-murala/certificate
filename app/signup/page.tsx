// app/signup/page.tsx
export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FF] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-[#0D1B3E] mb-6 text-center">Create Account</h1>
        
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />
          <input 
            type="password" 
            placeholder="Confirm Password" 
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />

          <button 
            type="submit" 
            className="w-full py-3 rounded-xl bg-linear-to-r from-[#4C6FFF] to-[#A259FF] text-white font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-500 mt-4">
          Already have an account? <a href="/login" className="text-[#4C6FFF] font-semibold">Login</a>
        </p>
      </div>
    </div>
  )
}
