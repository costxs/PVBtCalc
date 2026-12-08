import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSelector } from "react-redux";
import { FiTrash2, FiUserPlus } from "react-icons/fi";
import { API_BASE } from "../services/api";
import { translateIfKey, useT } from "../i18n";
import type { RootState } from "../redux/store";

interface AdminItem {
  user_id: string;
  name: string;
  email: string;
  fixed: boolean;
}

// Erro do backend vem como chave i18n em `detail`; qualquer outra coisa vira `fallback`.
async function errorKey(res: Response, fallback: string) {
  const body = await res.json().catch(() => null);
  return typeof body?.detail === "string" && body.detail.includes(".") ? body.detail : fallback;
}

export default function AdminManager() {
  const { t } = useT();
  const { token, profile } = useSelector((state: RootState) => state.user);
  const headers = { Authorization: `Bearer ${token}` };

  const [admins, setAdmins] = useState<AdminItem[]>([]);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await fetch(`${API_BASE}/admin/admins`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error(await errorKey(res, "admin.err_load"));
      setAdmins(((await res.json()) as { admins: AdminItem[] }).admins ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "admin.err_load");
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch(`${API_BASE}/admin/admins`, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      if (!res.ok) throw new Error(await errorKey(res, "admin.err_add"));
      setEmail("");
      setNotice(t("admin.admin_added", { email: value }));
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "admin.err_add");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (a: AdminItem) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch(`${API_BASE}/admin/admins/${encodeURIComponent(a.user_id)}`, { method: "DELETE", headers });
      if (!res.ok) throw new Error(await errorKey(res, "admin.err_remove"));
      setNotice(t("admin.admin_removed", { email: a.email }));
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "admin.err_remove");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admins-manager">
      <form className="admins-form" onSubmit={add}>
        <input
          type="email"
          className="search-input"
          placeholder={t("admin.admin_email_ph")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={busy}
        />
        <button type="submit" disabled={busy || !email.trim()}>
          <FiUserPlus size={15} />
          <span>{t("admin.admin_add")}</span>
        </button>
      </form>
      <div className="kpi-desc">{t("admin.admin_add_hint")}</div>

      {error && <div className="error">{translateIfKey(t, error)}</div>}
      {notice && <div className="notice">{notice}</div>}

      <table>
        <thead>
          <tr>
            <th>{t("admin.col_name")}</th>
            <th>{t("admin.col_email")}</th>
            <th style={{ width: "140px" }} />
          </tr>
        </thead>
        <tbody>
          {admins.map((a) => (
            <tr key={a.user_id}>
              <td style={{ fontWeight: 600 }}>
                {a.name || t("admin.unnamed")}
                {a.user_id === profile?.id && <span className="badge" style={{ marginLeft: "8px" }}>{t("admin.admin_you")}</span>}
                {a.fixed && <span className="badge green" style={{ marginLeft: "8px" }}>{t("admin.admin_fixed")}</span>}
              </td>
              <td>{a.email}</td>
              <td style={{ textAlign: "right" }}>
                {!a.fixed && a.user_id !== profile?.id && (
                  <button type="button" className="ghost" disabled={busy} onClick={() => remove(a)} title={t("admin.admin_remove_title")}>
                    <FiTrash2 size={14} />
                    <span>{t("admin.admin_remove")}</span>
                  </button>
                )}
              </td>
            </tr>
          ))}
          {!admins.length && (
            <tr>
              <td colSpan={3} className="empty-state">{t("admin.admin_empty")}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
