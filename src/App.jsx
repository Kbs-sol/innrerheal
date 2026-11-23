import React, { useEffect, useState } from 'react';
import Admin from './Admin.jsx';
import { clinicContent, contentStore } from './data.js';
import { getRoute, normalizePath, RoutePage } from './InnerhealPages.jsx';

class AdminErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error('Admin route failed to render', error); }
  render() {
    if (this.state.error) return <main className="admin-loading"><div><h1>Dashboard could not load</h1><p>{String(this.state.error?.message || this.state.error)}</p><a href="/">Return to Innerheal</a></div></main>;
    return this.props.children;
  }
}

export default function App({ path }) {
  const currentPath = normalizePath(path ?? (typeof window === 'undefined' ? '/' : window.location.pathname));
  const route = getRoute(currentPath);
  const [data, setData] = useState(clinicContent);

  useEffect(() => {
    let active = true;
    contentStore.load().then(saved => { if (active) setData(saved); });
    return () => { active = false; };
  }, []);

  if (currentPath === '/admin/') return <AdminErrorBoundary><Admin/></AdminErrorBoundary>;
  return <RoutePage path={route.notFound ? '/404.html' : currentPath} data={data}/>;
}
