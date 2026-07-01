import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home     from './pages/Home';
import Login    from './pages/Login';
import Register from './pages/Register';
import Watch    from './pages/Watch';
import Search   from './pages/Search';
import Profile  from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"        element={<Home />}     />
          <Route path="/login"   element={<Login />}    />
          <Route path="/register" element={<Register />} />
          <Route path="/watch"   element={<Watch />}    />
          <Route path="/search"  element={<Search />}   />
          <Route path="/profile" element={<Profile />}  />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;