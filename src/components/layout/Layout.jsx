import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import ToastNotification from '../common/ToastNotification';

export default function Layout({ children, hideFooter = false }) {
  return (
    <div className="flex min-h-screen flex-col bg-bgPrimary text-textPrimary">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      {!hideFooter && <Footer />}
      <CartDrawer />
      <ToastNotification />
    </div>
  );
}
