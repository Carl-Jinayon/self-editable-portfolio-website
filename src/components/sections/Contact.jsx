import { useState } from "react";
import { useStore } from "../../context";
import Editable from "../Editable";
import { ArrowUpRight, Mail, MapPin, Phone } from "../../icons";

export default function Contact() {
  const { data } = useStore();
  const c = data.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name} — via profile site`);
    const body = encodeURIComponent(`${form.message}\n\n—\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-grid">
      <div className="glass contact-info">
        <p className="contact-note">
          <Editable path={["contact", "note"]} multiline maxLength={400} />
        </p>
        <ul className="contact-list">
          <li>
            <Mail size={16} />
            <Editable path={["contact", "email"]} maxLength={60} />
          </li>
          <li>
            <Phone size={16} />
            <Editable path={["contact", "phone"]} maxLength={40} />
          </li>
          <li>
            <MapPin size={16} />
            <Editable path={["contact", "location"]} maxLength={60} />
          </li>
        </ul>
      </div>
      <form className="glass contact-form" onSubmit={submit}>
        <input
          required
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <textarea
          required
          rows={5}
          placeholder="Your message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <button className="btn btn-primary" type="submit">
          Send message <ArrowUpRight size={16} />
        </button>
        <p className="form-note">Opens your email client with the message pre-filled.</p>
      </form>
    </div>
  );
}