import { useEffect, useState } from 'react';
import { Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const initialForm = {
  title: '',
  content: '',
  noteDate: new Date().toISOString().slice(0, 10),
  timeSlot: '',
};

export default function SchedulePage() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const load = () => {
    api
      .get('/schedule')
      .then((res) => {
        setNotes(res);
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
      await api.post('/schedule', form);
      setForm(initialForm);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/schedule/${id}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Note lịch</h2>
        <p className="mt-1 text-sm text-slate-500">Ghi chú công việc, sự kiện theo ngày và khung giờ.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Tiêu đề lịch (vd: Họp team / Đọc sách)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none sm:col-span-1"
          />
          <input
            type="date"
            required
            value={form.noteDate}
            onChange={(e) => setForm({ ...form, noteDate: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Khung giờ (vd: 19:30 - 21:00)"
            value={form.timeSlot}
            onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Nội dung chi tiết..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Lưu note
          </button>
        </div>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {notes.length === 0 ? (
          <p className="col-span-full rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            Chưa có ghi chú lịch trình nào.
          </p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{note.title}</h3>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                    aria-label="Xóa"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {note.content && <p className="mt-1.5 text-sm text-slate-600">{note.content}</p>}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {note.noteDate}
                </span>
                {note.timeSlot && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {note.timeSlot}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
