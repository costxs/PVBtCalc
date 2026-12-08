import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FiTrash2, FiUserPlus } from "react-icons/fi";
import { API_BASE } from "../services/api";
import { translateIfKey, useT } from "../i18n";
import type { RootState } from "../redux/store";

interface AdminItem {
  user_id: string;
  name: string;
  email: string;
}

/** Lista, adiciona e remove administradores (somente admins; a API confere). */
export default function AdminManager() {
  const { t } = useT();
  const { token, profile } = useSelector((state: RootState) => state.user);

  const [admins, setAdmins] = useState<AdminItem[]>([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const call = useCallback(
    async <T,>(path: string, body?: unknown): Promise<T | null> => {
      const res = await fetch(`${API_BASE}${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(typeof data?.detail === "string" && data.detail.includes(".") ? data.detail : "admin.err_action");
      }
      return res.status === 204 ? null : ((await res.json()) as T);
    },
    [token],
  );

  const fail = (err: unknown) => setError(err instanceof Error ? err.message : "admin.err_action");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setAdmins((await call<AdminItem[]>("/admin/admins")) ?? []);
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  }, [call]);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!value) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await call("/admin/admins", { email: value });
      setNotice(t("admin.mgr_added", { email: value }));
      setEmail("");
      await load();
    } catch (err) {
      fail(err);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (a: AdminItem) => {
    if (!window.confirm(t("admin.mgr_confirm_remove", { email: a.email }))) return;
    setError("");
    setNotice("");
    try {
      await call("/admin/admins/remove", { user_id: a.user_id });
      setNotice(t("admin.mgr_removed", { email: a.email }));
      await load();
    } catch (err) {
      fail(err);
    }
  };

  return (
    <>
      <form className="card filters-bar" onSubmit={add}>
        <div className="filter-row">
          <div className="filter-group">
            <FiUserPlus size={16} color="#64748b" />
            <span className="filter-label">{t("admin.mgr_add_label")}</span>
          </div>
          <input
            type="email"
            className="search-input"
            style={{ flex: 1, minWidth: "240px" }}
            placeholder={t("admin.mgr_email_ph")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" disabled={saving}>
            {saving ? t("admin.mgr_saving") : t("admin.mgr_add")}
          </button>
        </div>
        <div className="mgr-hint">{t("admin.mgr_hint")}</div>
      </form>

      {error && <div className="error">{translateIfKey(t, error)}</div>}
      {notice && <div className="notice">{notice}</div>}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t("admin.col_name")}</th>
              <th>{t("admin.col_email")}</th>
              <th style={{ width: "120px" }} />
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.user_id}>
                <td style={{ fontWeight: 600 }}>{a.name}</td>
                <td>{a.email}</td>
                <td style={{ textAlign: "right" }}>
                  {a.user_id === profile?.id ? (
                    <span className="badge green">{t("admin.mgr_you")}</span>
                  ) : (
                    <button
                      type="button"
                      className="ghost"
                      style={{ height: "32px", padding: "0 10px" }}
                      onClick={() => remove(a)}
                      title={t("admin.mgr_remove_title")}
                    >
                      <FiTrash2 size={14} />
                      <span>{t("admin.mgr_remove")}</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {!admins.length && !loading && (
              <tr>
                <td colSpan={3} className="empty-state">{t("admin.mgr_empty")}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
