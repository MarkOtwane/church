import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Ministries from './pages/Ministries';
import Sermons from './pages/Sermons';
import Events from './pages/Events';
import Give from './pages/Give';
import Contact from './pages/Contact';
import AdminApp from './admin/AdminApp';
import { PageHero, useDocumentTitle } from './components/ui';

function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <>
      <PageHero eyebrow="404" title="This page could not be found" />
      <div className="container-x py-20 text-center">
        <Link to="/" className="btn btn-navy">
          Back to home
        </Link>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="admin/*" element={<AdminApp />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="ministries" element={<Ministries />} />
        <Route path="sermons" element={<Sermons />} />
        <Route path="events" element={<Events />} />
        <Route path="give" element={<Give />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
