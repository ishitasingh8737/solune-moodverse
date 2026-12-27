import { useState } from "react";
import { motion } from "framer-motion";
import { X, Mail, Lock } from "lucide-react";
import { supabase } from "./supabase";

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) return;

    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
  email: email.trim(),
  password,

  options: {
    emailRedirectTo:
      window.location.hostname === "localhost"
        ? "http://localhost:5173"
        : "https://solune-moodverse.vercel.app",
  },
});

        if (error) throw error;

        setMessage(
          "check your inbox ✦ we sent you a little confirmation link."
        );
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (error) throw error;

        onClose();
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      style={styles.backdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          style={styles.close}
          onClick={onClose}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <span style={styles.moon}>☾</span>

        <p style={styles.label}>
          {mode === "login" ? "WELCOME BACK" : "A LITTLE SPACE OF YOUR OWN"}
        </p>

        <h2 style={styles.title}>
          {mode === "login" ? "come back to solune." : "make solune yours."}
        </h2>

        <p style={styles.copy}>
          {mode === "login"
            ? "your thoughts and little moments are waiting."
            : "save your thoughts and find them again, wherever you are."}
        </p>

        <form onSubmit={submit}>
          <label style={styles.field}>
            <Mail size={15} />

            <input
              type="email"
              placeholder="your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label style={styles.field}>
            <Lock size={15} />

            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={styles.submit}
          >
            {loading
              ? "just a moment..."
              : mode === "login"
              ? "enter my space →"
              : "create my space →"}
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        <button
          style={styles.switch}
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setMessage("");
          }}
        >
          {mode === "login"
            ? "new here? create your space"
            : "already have a space? log in"}
        </button>

        <small style={styles.note}>
          your journal belongs to your account ♡
        </small>
      </motion.div>
    </motion.div>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: 999,
    display: "grid",
    placeItems: "center",
    padding: "20px",
    background: "rgba(25, 27, 22, .28)",
    backdropFilter: "blur(16px)",
  },

  card: {
    width: "min(460px, 94vw)",
    padding: "48px 42px 38px",
    borderRadius: "26px",
    position: "relative",
    textAlign: "center",
    color: "#34372e",
    background:
      "linear-gradient(145deg, rgba(250,248,239,.98), rgba(225,232,211,.98))",
    boxShadow: "0 30px 100px rgba(40,50,30,.18)",
  },

  close: {
    position: "absolute",
    right: "20px",
    top: "20px",
    border: 0,
    background: "transparent",
    color: "inherit",
    cursor: "pointer",
  },

  moon: {
    fontSize: "27px",
  },

  label: {
    marginTop: "18px",
    fontSize: "8px",
    letterSpacing: ".26em",
    opacity: 0.5,
  },

  title: {
    margin: "15px 0 10px",
    fontFamily: "Italiana, serif",
    fontSize: "38px",
    fontWeight: 400,
  },

  copy: {
    margin: "0 auto 28px",
    maxWidth: "330px",
    fontSize: "12px",
    lineHeight: 1.7,
    opacity: 0.6,
  },

  field: {
    height: "52px",
    marginBottom: "10px",
    padding: "0 15px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid rgba(52,55,46,.16)",
    background: "rgba(255,255,255,.35)",
  },

  submit: {
    width: "100%",
    height: "50px",
    marginTop: "5px",
    border: 0,
    background: "#34372e",
    color: "#f7f4eb",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: ".1em",
  },

  message: {
    margin: "18px 0 0",
    fontSize: "11px",
    lineHeight: 1.6,
  },

  switch: {
    marginTop: "22px",
    padding: "6px",
    border: 0,
    borderBottom: "1px solid rgba(52,55,46,.25)",
    background: "transparent",
    color: "inherit",
    cursor: "pointer",
    fontSize: "10px",
  },

  note: {
    display: "block",
    marginTop: "25px",
    opacity: 0.4,
    fontSize: "9px",
  },
};