import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircleIcon, AtSignIcon, LockIcon, UserIcon, BriefcaseIcon } from 'lucide-react';
import { categories } from '../utils/mockData';
import api from '../utils/api';
const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  // Login form state
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  // Register form state
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'regular' as 'regular' | 'worker',
    skills: [] as string[]
  });
  // Form errors
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
  const [registerErrors, setRegisterErrors] = useState<Record<string, string>>({});
  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setLoginForm({
      ...loginForm,
      [name]: value
    });
    // Clear error when field is edited
    if (loginErrors[name]) {
      setLoginErrors({
        ...loginErrors,
        [name]: ''
      });
    }
  };
  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setRegisterForm({
      ...registerForm,
      [name]: value
    });
    // Clear error when field is edited
    if (registerErrors[name]) {
      setRegisterErrors({
        ...registerErrors,
        [name]: ''
      });
    }
  };
  const handleSkillsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setRegisterForm({
      ...registerForm,
      skills: selectedOptions
    });
    // Clear error when field is edited
    if (registerErrors.skills) {
      setRegisterErrors({
        ...registerErrors,
        skills: ''
      });
    }
  };
  const handleUserTypeChange = (type: 'regular' | 'worker') => {
    setRegisterForm({
      ...registerForm,
      userType: type
    });
  };
  const validateLoginForm = () => {
    const errors: Record<string, string> = {};
    if (!loginForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(loginForm.email)) {
      errors.email = 'Email is invalid';
    }
    if (!loginForm.password) {
      errors.password = 'Password is required';
    }
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };
  const validateRegisterForm = () => {
    const errors: Record<string, string> = {};
    if (!registerForm.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!registerForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(registerForm.email)) {
      errors.email = 'Email is invalid';
    }
    if (!registerForm.password) {
      errors.password = 'Password is required';
    } else if (registerForm.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    if (!registerForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (registerForm.password !== registerForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    if (registerForm.userType === 'worker' && registerForm.skills.length === 0) {
      errors.skills = 'Please select at least one skill';
    }
    setRegisterErrors(errors);
    return Object.keys(errors).length === 0;
  };
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateLoginForm()) {
      try {
        const data = await api.post('/auth/login', loginForm);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
        navigate('/');
      } catch (error) {
        setLoginErrors({
          email: 'Invalid email or password'
        });
      }
    }
  };
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateRegisterForm()) {
      try {
        const data = await api.post('/auth/register', registerForm);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
        navigate('/');
      } catch (error: any) {
        setRegisterErrors({
          email: error.message || 'Registration failed. Try again.'
        });
      }
    }
  };
  return <div className="bg-gray-50 min-h-screen w-full py-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Tab navigation */}
          <div className="flex">
            <button className={`flex-1 py-4 text-center font-medium ${isLogin ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`} onClick={() => setIsLogin(true)}>
              Login
            </button>
            <button className={`flex-1 py-4 text-center font-medium ${!isLogin ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`} onClick={() => setIsLogin(false)}>
              Register
            </button>
          </div>
          <div className="p-6">
            {isLogin ? <form onSubmit={handleLoginSubmit}>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Welcome Back
                </h2>
                <div className="mb-4">
                  <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <AtSignIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="email" id="login-email" name="email" value={loginForm.email} onChange={handleLoginChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${loginErrors.email ? 'border-red-500' : 'border-gray-300'}`} placeholder="your@email.com" />
                  </div>
                  {loginErrors.email && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {loginErrors.email}
                    </p>}
                </div>
                <div className="mb-6">
                  <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="password" id="login-password" name="password" value={loginForm.password} onChange={handleLoginChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${loginErrors.password ? 'border-red-500' : 'border-gray-300'}`} placeholder="••••••••" />
                  </div>
                  {loginErrors.password && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {loginErrors.password}
                    </p>}
                </div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                      Remember me
                    </label>
                  </div>
                  <div className="text-sm">
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">
                      Forgot password?
                    </a>
                  </div>
                </div>
                <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Sign In
                </button>
              </form> : <form onSubmit={handleRegisterSubmit}>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Create Account
                </h2>
                {/* User Type Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    I want to register as:
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => handleUserTypeChange('regular')} className={`flex items-center justify-center px-4 py-3 border-2 rounded-lg transition-all ${registerForm.userType === 'regular' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'}`}>
                      <UserIcon className="h-5 w-5 mr-2" />
                      <span className="font-medium">Regular User</span>
                    </button>
                    <button type="button" onClick={() => handleUserTypeChange('worker')} className={`flex items-center justify-center px-4 py-3 border-2 rounded-lg transition-all ${registerForm.userType === 'worker' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'}`}>
                      <BriefcaseIcon className="h-5 w-5 mr-2" />
                      <span className="font-medium">Worker</span>
                    </button>
                  </div>
                  {registerForm.userType === 'worker' && <p className="mt-2 text-sm text-gray-600">
                      Workers can offer their skills and respond to help
                      requests
                    </p>}
                </div>
                <div className="mb-4">
                  <label htmlFor="register-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" id="register-name" name="name" value={registerForm.name} onChange={handleRegisterChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${registerErrors.name ? 'border-red-500' : 'border-gray-300'}`} placeholder="John Doe" />
                  </div>
                  {registerErrors.name && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {registerErrors.name}
                    </p>}
                </div>
                <div className="mb-4">
                  <label htmlFor="register-email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <AtSignIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="email" id="register-email" name="email" value={registerForm.email} onChange={handleRegisterChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${registerErrors.email ? 'border-red-500' : 'border-gray-300'}`} placeholder="your@email.com" />
                  </div>
                  {registerErrors.email && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {registerErrors.email}
                    </p>}
                </div>
                {/* Skills field - only shown for workers */}
                {registerForm.userType === 'worker' && <div className="mb-4">
                    <label htmlFor="register-skills" className="block text-sm font-medium text-gray-700 mb-1">
                      Skills & Services
                    </label>
                    <select id="register-skills" name="skills" multiple value={registerForm.skills} onChange={handleSkillsChange} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${registerErrors.skills ? 'border-red-500' : 'border-gray-300'}`} size={6}>
                      {categories.map(category => <option key={category} value={category}>
                          {category}
                        </option>)}
                    </select>
                    <p className="mt-1 text-xs text-gray-500">
                      Hold Ctrl (Cmd on Mac) to select multiple skills
                    </p>
                    {registerErrors.skills && <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircleIcon className="h-4 w-4 mr-1" />
                        {registerErrors.skills}
                      </p>}
                  </div>}
                <div className="mb-4">
                  <label htmlFor="register-password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="password" id="register-password" name="password" value={registerForm.password} onChange={handleRegisterChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${registerErrors.password ? 'border-red-500' : 'border-gray-300'}`} placeholder="••••••••" />
                  </div>
                  {registerErrors.password && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {registerErrors.password}
                    </p>}
                </div>
                <div className="mb-6">
                  <label htmlFor="register-confirm-password" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="password" id="register-confirm-password" name="confirmPassword" value={registerForm.confirmPassword} onChange={handleRegisterChange} className={`pl-10 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${registerErrors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`} placeholder="••••••••" />
                  </div>
                  {registerErrors.confirmPassword && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {registerErrors.confirmPassword}
                    </p>}
                </div>
                <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Create Account
                </button>
              </form>}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button type="button" className="text-indigo-600 hover:text-indigo-500 font-medium" onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default AuthPage;