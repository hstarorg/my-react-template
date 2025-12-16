import { Outlet } from 'react-router';

export function ConsoleLayout() {
  return (
    <div>
      <header>header</header>
      <main className='p-4'>
        <Outlet />
      </main>
    </div>
  );
}
