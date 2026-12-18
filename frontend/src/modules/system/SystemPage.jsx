import { useEffect, useState } from 'react';
import { Server, Database, Cpu } from 'lucide-react';
import { api } from '../../services/api';

export default function SystemPage() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/system/status')
      .then((res) => setStatus(res))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Phân hệ Hệ thống</h2>
        <p className="mt-1 text-sm text-slate-500">
          Kiểm tra kết nối Backend Java Spring Boot, Profile DB & Kafka.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Chưa kết nối được Backend Java (<code>localhost:8080</code>): {error}
        </div>
      )}

      {status && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Server className="h-4 w-4" />
              <span className="text-xs font-medium">Backend Service</span>
            </div>
            <p className="mt-2 font-semibold text-slate-900">{status.service}</p>
            <p className="text-xs text-slate-500">Java {status.javaVersion}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Database className="h-4 w-4" />
              <span className="text-xs font-medium">Active DB Profile</span>
            </div>
            <p className="mt-2 font-semibold text-slate-900">{status.profile}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Cpu className="h-4 w-4" />
              <span className="text-xs font-medium">Kafka Producer</span>
            </div>
            <p
              className={`mt-2 font-semibold ${
                status.kafkaEnabled ? 'text-emerald-600' : 'text-slate-600'
              }`}
            >
              {status.kafkaEnabled ? 'ENABLED (localhost:9092)' : 'DISABLED (Local mode)'}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 space-y-2">
        <p className="font-semibold text-slate-900">Chuyển sang Combo OracleDB + Kafka + Go Worker:</p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
{`docker compose up -d
cd backend && mvn spring-boot:run -Dspring-boot.run.profiles=oracle`}
        </pre>
      </div>
    </div>
  );
}
