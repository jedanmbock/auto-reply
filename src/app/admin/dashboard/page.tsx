import { LogoutButton } from './LogoutButton';
import { IntentManager } from './IntentManager';

export default function DashboardPage() {

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord Admin</h1>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <IntentManager />
      </main>
    </div>
  );
}