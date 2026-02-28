import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import { Trash2, Edit, Plus, X } from 'lucide-react';

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [isEditing, setIsEditing] = useState(null); // Stores ID of event being edited
    const [form, setForm] = useState({ title: '', description: '', date: '', bannerImage: '', sponsors: [{ name: '', website: '' }] });

    useEffect(() => { fetchEvents(); }, []);

    const fetchEvents = async () => {
        try {
            const { data } = await API.get('/events');
            setEvents(Array.isArray(data) ? data : []);
        } catch (err) { console.error("Fetch Error", err); }
    };

    const handleSponsorChange = (index, field, value) => {
        const newSponsors = [...form.sponsors];
        newSponsors[index][field] = value;
        setForm({ ...form, sponsors: newSponsors });
    };

    const addSponsor = () => setForm({ ...form, sponsors: [...form.sponsors, { name: '', website: '' }] });
    const removeSponsor = (index) => setForm({ ...form, sponsors: form.sponsors.filter((_, i) => i !== index) });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await API.put(`/events/${isEditing}`, form);
                alert("Event Updated!");
            } else {
                await API.post('/events', form);
                alert("Event Created!");
            }
            resetForm();
            fetchEvents();
        } catch (err) { alert(err.response?.data?.message || "Error saving event"); }
    };

    const editEvent = (ev) => {
        setIsEditing(ev._id);
        setForm({
            title: ev.title,
            description: ev.description,
            date: ev.date.split('T')[0],
            bannerImage: ev.bannerImage,
            sponsors: ev.sponsors.map(s => ({ name: s.name, website: s.website }))
        });
        window.scrollTo(0, 0);
    };

    const deleteEvent = async (id) => {
        if (window.confirm("Delete this event?")) {
            await API.delete(`/events/${id}`);
            fetchEvents();
        }
    };

    const resetForm = () => {
        setIsEditing(null);
        setForm({ title: '', description: '', date: '', bannerImage: '', sponsors: [{ name: '', website: '' }] });
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Event Manager</h1>
                    <button onClick={() => {localStorage.clear(); window.location.reload();}} className="text-red-500 underline">Logout</button>
                </div>

                {/* --- FORM SECTION --- */}
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg mb-10 border-t-4 border-blue-500">
                    <h2 className="text-xl font-semibold mb-4">{isEditing ? 'Edit Event' : 'Create New Event'}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Event Title" className="border p-3 rounded" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
                        <input type="date" className="border p-3 rounded" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} required />
                        <textarea placeholder="Description" className="border p-3 rounded col-span-full" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
                        <input type="text" placeholder="Banner Image URL" className="border p-3 rounded col-span-full" value={form.bannerImage} onChange={(e) => setForm({...form, bannerImage: e.target.value})} />
                    </div>

                    <div className="mt-6">
                        <label className="font-bold text-gray-700">Sponsors</label>
                        {form.sponsors.map((s, i) => (
                            <div key={i} className="flex gap-3 mt-2 animate-in fade-in">
                                <input type="text" placeholder="Sponsor Name" className="border p-2 flex-1 rounded" value={s.name} onChange={(e) => handleSponsorChange(i, 'name', e.target.value)} required />
                                <input type="text" placeholder="Website (optional)" className="border p-2 flex-1 rounded" value={s.website} onChange={(e) => handleSponsorChange(i, 'website', e.target.value)} />
                                <button type="button" onClick={() => removeSponsor(i)} className="p-2 text-red-500"><X size={20}/></button>
                            </div>
                        ))}
                        <button type="button" onClick={addSponsor} className="mt-2 flex items-center text-blue-600 font-medium"><Plus size={16}/> Add Sponsor</button>
                    </div>

                    <div className="mt-8 flex gap-3">
                        <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                            {isEditing ? 'Update Event' : 'Save Event'}
                        </button>
                        {isEditing && <button type="button" onClick={resetForm} className="bg-gray-300 px-6 rounded-lg">Cancel</button>}
                    </div>
                </form>

                {/* --- LIST SECTION --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map(ev => (
                        <div key={ev._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition border border-gray-200">
                            <img src={ev.bannerImage || 'https://via.placeholder.com/400x200'} alt="banner" className="h-48 w-full object-cover" />
                            <div className="p-4">
                                <h3 className="text-xl font-bold text-gray-800">{ev.title}</h3>
                                <p className="text-blue-600 text-sm font-semibold mb-2">{new Date(ev.date).toDateString()}</p>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{ev.description}</p>
                                
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {ev.sponsors?.map((sp, idx) => (
                                        <span key={idx} className="bg-gray-100 text-gray-700 text-[10px] px-2 py-1 rounded-full border border-gray-300">{sp.name}</span>
                                    ))}
                                </div>

                                <div className="flex justify-between pt-4 border-t border-gray-100">
                                    <button onClick={() => editEvent(ev)} className="flex items-center text-amber-600 hover:text-amber-700 font-medium">
                                        <Edit size={16} className="mr-1"/> Edit
                                    </button>
                                    <button onClick={() => deleteEvent(ev._id)} className="flex items-center text-red-600 hover:text-red-700 font-medium">
                                        <Trash2 size={16} className="mr-1"/> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;