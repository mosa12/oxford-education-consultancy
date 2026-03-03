import Link from "next/link";

export default function EmployeePortal() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <div className="max-w-2xl w-full px-6 grid md:grid-cols-2 gap-8">
        <Link href="/employee/apply" className="group">
          <div className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all text-center border-2 border-transparent hover:border-oxford">
            <div className="text-7xl mb-6">📄</div>
            <h3 className="text-3xl font-bold mb-3">Apply for Job</h3>
            <p className="text-gray-600">Join our growing team</p>
          </div>
        </Link>

        <Link href="/employee/login" className="group">
          <div className="bg-oxford text-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all text-center">
            <div className="text-7xl mb-6">🔑</div>
            <h3 className="text-3xl font-bold mb-3">Employee Login</h3>
            <p className="opacity-90">Access internal dashboard</p>
          </div>
        </Link>
      </div>
    </div>
  );
}