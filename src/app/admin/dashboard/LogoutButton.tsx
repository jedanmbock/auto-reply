'use client';

import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
    >
      Déconnexion
    </button>
  );
}
