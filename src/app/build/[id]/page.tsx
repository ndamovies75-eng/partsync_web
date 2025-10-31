'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getBuild } from '@/app/lib/api';
import Image from 'next/image';

export default function BuildPage() {
  const { id } = useParams();
  const [build, setBuild] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getBuild(id as string)
      .then(setBuild)
      .catch(() => setError('Build not found'));
  }, [id]);

  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
  if (!build) return <div className="p-8 text-center">Loading build...</div>;

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">{build.title}</h1>
      {build.description && (
        <p className="text-gray-500 mb-8">{build.description}</p>
      )}

      <div className="grid gap-6">
        {build.components.map((comp: any) => {
          const snapshot = comp.snapshot;
          const typeLabel = comp.type?.toUpperCase().replace(/_/g, ' ');

          return (
            <div
              key={comp.type}
              className="border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row items-center gap-4 hover:shadow-md transition"
            >
              <div className="w-32 h-32 flex-shrink-0 relative">
                <Image
                  src={
                    snapshot.image ||
                    'https://via.placeholder.com/200?text=No+Image'
                  }
                  alt={snapshot.name || 'Component'}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-semibold">{snapshot.name}</h2>
                {typeLabel && (
                  <p className="text-sm text-gray-400 mt-1">{typeLabel}</p>
                )}
                {snapshot.price && (
                  <p className="text-gray-700 font-medium mt-2">
                    💰 ₹{snapshot.price}
                  </p>
                )}
                <div className="mt-3 flex gap-2 flex-wrap justify-center sm:justify-start">
                  {snapshot.tags?.map((tag: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-sm rounded-full bg-blue-100 text-blue-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Optional hardware details */}
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  {snapshot.vram && <p>🧠 VRAM: {snapshot.vram} GB</p>}
                  {snapshot.tdp && <p>⚡ TDP: {snapshot.tdp} W</p>}
                  {snapshot.score && <p>🔥 Performance Score: {snapshot.score}</p>}
                  {snapshot.cpu_socket && <p>🧬 Socket: {snapshot.cpu_socket}</p>}
                  {snapshot.ram_type && <p>💾 RAM Type: {snapshot.ram_type}</p>}
                  {snapshot.chipset && <p>🖥️ Chipset: {snapshot.chipset}</p>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
