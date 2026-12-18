import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const initialForm = { title: '', subject: '', notes: '' };

export default function StudyPage() {
  const [topics, setTopics] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const load = () => {
    api
      .get('/study')
      .then((res) => {
        setTopics(res);
        setError('');
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/study', form);
      setForm(initialForm);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`/study/${id}/toggle`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/study/${id}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Học tập</h2>
        <p className="mt-1 text-sm text-slate-500">Danh sách kiến thức, chủ đề cần học và ghi chú.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4"
      >
        <input
          type="text"
          required
          placeholder="Chủ đề (vd: Spring Security)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Môn / Lĩnh vực (vd: Java)"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Ghi chú ngắn"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          Thêm
        </button>
      </form>

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {topics.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-500">Chưa có chủ đề học tập nào.</p>
        ) : (
          topics.map((topic) => (
            <div key={topic.id} className="flex items-start justify-between gap-4 p-4">
              <button
                type="button"
                onClick={() => handleToggle(topic.id)}
                className="flex flex-1 items-start gap-3 text-left"
              >
                {topic.completed ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div>
                  <p
                    className={`font-medium ${
                      topic.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                    }`}
                  >
                    {topic.title}
                    {topic.subject && (
                      <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-600">
                        {topic.subject}
                      </span>
                    )}
                  </p>
                  {topic.notes && <p className="mt-0.5 text-xs text-slate-500">{topic.notes}</p>}
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(topic.id)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                aria-label="Xóa"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
