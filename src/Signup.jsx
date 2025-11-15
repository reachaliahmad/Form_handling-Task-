import { useState } from 'react';

const Signup = () => {
  const [users, setUsers] = useState([]);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    emailOrPhone: '',
    password: '',
    day: '',
    month: '',
    year: '',
    gender: '',
    customGender: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userData.firstName || !userData.lastName || !userData.emailOrPhone || !userData.password || !userData.day || !userData.month || !userData.year || !userData.gender) {
      alert('Please fill in all required fields.');
      return;
    }
    setUsers([...users, userData]);
    console.log(users);
    setUserData({
      firstName: '',
      lastName: '',
      emailOrPhone: '',
      password: '',
      day: '',
      month: '',
      year: '',
      gender: '',
      customGender: ''
    });
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center px-4 py-8 relative overflow-hidden animate-fade-in">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse"></div>
      <div className="bg-white p-12 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-200 backdrop-blur-sm relative z-10 transform hover:scale-105 transition-all duration-500 hover:shadow-3xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-blue-600 mb-3 drop-shadow-lg animate-bounce">Sign Up</h1>
          <p className="text-gray-600 text-xl font-medium animate-fade-in-up">It's quick and easy.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="firstName"
              value={userData.firstName}
              onChange={handleChange}
              placeholder="First name"
              className="w-full p-5 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
              required
            />
            <input
              type="text"
              name="lastName"
              value={userData.lastName}
              onChange={handleChange}
              placeholder="Last name"
              className="w-full p-5 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
              required
            />
          </div>
          <input
            type="text"
            name="emailOrPhone"
            value={userData.emailOrPhone}
            onChange={handleChange}
            placeholder="Mobile number or email"
            className="w-full p-5 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
            required
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={userData.password}
              onChange={handleChange}
              placeholder="New password"
              className="w-full p-5 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-purple-600 transition-colors duration-300"
            >
              {showPassword ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-4 animate-fade-in">Date of Birth</label>
            <div className="grid grid-cols-3 gap-4">
              <select
                name="day"
                value={userData.day}
                onChange={handleChange}
                className="p-4 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
                required
              >
                <option value="">Day</option>
                {days.map(day => <option key={day} value={day}>{day}</option>)}
              </select>
              <select
                name="month"
                value={userData.month}
                onChange={handleChange}
                className="p-4 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
                required
              >
                <option value="">Month</option>
                {months.map(month => <option key={month} value={month}>{month}</option>)}
              </select>
              <select
                name="year"
                value={userData.year}
                onChange={handleChange}
                className="p-4 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl"
                required
              >
                <option value="">Year</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-4 animate-fade-in">Gender</label>
            <div className="grid grid-cols-3 gap-4">
              <label className="flex items-center justify-center p-4 border-2 border-gray-300 rounded-2xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 bg-gray-50 shadow-lg hover:shadow-xl focus-within:shadow-2xl">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={userData.gender === 'Female'}
                  onChange={handleChange}
                  className="mr-3 accent-purple-600 scale-125"
                />
                <span className="font-medium text-gray-700">Female</span>
              </label>
              <label className="flex items-center justify-center p-4 border-2 border-gray-300 rounded-2xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 bg-gray-50 shadow-lg hover:shadow-xl focus-within:shadow-2xl">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={userData.gender === 'Male'}
                  onChange={handleChange}
                  className="mr-3 accent-purple-600 scale-125"
                />
                <span className="font-medium text-gray-700">Male</span>
              </label>
              <label className="flex items-center justify-center p-4 border-2 border-gray-300 rounded-2xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 bg-gray-50 shadow-lg hover:shadow-xl focus-within:shadow-2xl">
                <input
                  type="radio"
                  name="gender"
                  value="Custom"
                  checked={userData.gender === 'Custom'}
                  onChange={handleChange}
                  className="mr-3 accent-purple-600 scale-125"
                />
                <span className="font-medium text-gray-700">Custom</span>
              </label>
            </div>
            {userData.gender === 'Custom' && (
              <input
                type="text"
                name="customGender"
                value={userData.customGender}
                onChange={handleChange}
                placeholder="Custom gender"
                className="w-full p-5 border-2 border-gray-300 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 bg-gray-50 hover:bg-white shadow-lg hover:shadow-xl focus:shadow-2xl mt-4"
              />
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:from-purple-600 hover:to-pink-600 transform hover:scale-110 transition-all duration-300 animate-pulse"
          >
            Sign Up
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-8 text-center leading-relaxed animate-fade-in-up">
          By clicking Sign Up, you agree to our <span className="text-purple-600 hover:underline cursor-pointer hover:text-purple-800 transition-colors">Terms</span>, <span className="text-purple-600 hover:underline cursor-pointer hover:text-purple-800 transition-colors">Data Policy</span> and <span className="text-purple-600 hover:underline cursor-pointer hover:text-purple-800 transition-colors">Cookie Policy</span>.
        </p>
        <p className="text-xs text-gray-500 mt-4 text-center leading-relaxed animate-fade-in-up flex items-center justify-center">
          Created by ALI AHMAD <span className="text-red-500 ml-1">❤️</span>
        </p>
      </div>
      {users.length > 0 && (
        <div className="mt-12 w-full max-w-7xl animate-fade-in-up">
          <h2 className="text-4xl font-bold text-white mb-8 text-center drop-shadow-lg">Registered Users</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {users.map((user, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 animate-slide-in">
                <h3 className="text-2xl font-semibold text-purple-600 mb-6">{user.firstName} {user.lastName}</h3>
                <p className="text-gray-700 mb-3"><strong>Email/Phone:</strong> {user.emailOrPhone}</p>
                <p className="text-gray-700 mb-3"><strong>Password:</strong> {user.password}</p>
                <p className="text-gray-700 mb-3"><strong>DOB:</strong> {user.day}/{user.month}/{user.year}</p>
                <p className="text-gray-700"><strong>Gender:</strong> {user.gender} {user.customGender && `(${user.customGender})`}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
