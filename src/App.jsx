import Navbar from './components/Navbar.jsx';
import SupportChat from './components/SupportChat.jsx';
import { Outlet } from 'react-router-dom';

export default function App() {
  return (
    <>
      <h1>🛒 Techno</h1>
      <Navbar />
      <Outlet />
      <SupportChat />
    </>
  );
}
