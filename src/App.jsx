import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/login';
import RegistersPage from './pages/registers';
import DashboardPage from './pages/dashboard';


import Home from './pages/dashboardChild/home'
import Profile from './pages/dashboardChild/profile'
import Settings from './pages/dashboardChild/settings';
import Blogs from './pages/dashboardChild/blogs';

import ProtectedRoute from './routers/protectedRoute';


function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

     {/* // menggunakan guardian project di router react */}
     {/* sedangkan guard harus didalam element dan menjadi pembungkus contohnya dashboard page ini */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}>
      {/* // nested router -> dimana dashboard memiliki child  */}
      <Route path="home" element={<Home/>}/>
      <Route path="profile" element={<Profile/>}/>
            <Route path="settings" element={<Settings/>}/>
      <Route path="blogs" element={<Blogs/>}/>
      </Route>

      <Route path="/registers" element={<RegistersPage />} />
    </Routes>
  );
}


export default App