import { useState } from 'react';

function App() {
  // State to hold the list of registered users
  const [users, setUsers] = useState([]);
  
  // State to hold form input data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.role) return;

    // Add new user to the users array with a unique ID
    setUsers([...users, { ...formData, id: Date.now() }]);
    
    // Clear the form
    setFormData({ name: '', email: '', role: '' });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 tracking-tight mb-3">
          User Registration
        </h1>
        <p className="text-slate-400">Register new team members to generate their access cards.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-1">
          <div className="bg-black/40 backdrop-blur-md border border-slate-800/60 p-6 rounded-2xl shadow-2xl shadow-blue-900/10">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Add New User
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  placeholder="jane@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  placeholder="e.g. Frontend Developer"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
              >
                Generate Card
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Display Cards */}
        <div className="lg:col-span-2">
          {users.length === 0 ? (
            <div className="h-full min-h-[300px] border-2 border-dashed border-slate-800 rounded-2xl flex items-center justify-center text-slate-500">
              No users registered yet. Fill out the form to begin.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {users.map((user) => (
                <div 
                  key={user.id} 
                  className="group relative bg-slate-900/80 backdrop-blur-sm border border-slate-700 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)] overflow-hidden"
                >
                  {/* Decorative Background Glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                      {/* Avatar Placeholder */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-100">{user.name}</h3>
                        <p className="text-sm text-blue-400 font-medium">{user.role}</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-800">
                      <p className="text-sm text-slate-400 flex items-center gap-2">
                        <span className="text-slate-500">Email:</span> {user.email}
                      </p>
                      <p className="text-xs text-slate-600 mt-3 font-mono">
                        ID: {user.id}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;