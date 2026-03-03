export default function ServiceCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all hover:-translate-y-2 text-center border border-gray-100">
      <div className="text-6xl mb-6">{icon}</div>
      <h3 className="text-xl font-semibold mb-3 text-oxford">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}