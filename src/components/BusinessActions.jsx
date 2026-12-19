import { useState } from "react";
import { toast } from "sonner";
import { Check, Pause, Play, X } from "lucide-react";

import { adminApi } from "../api/adminApi";
import { getMessage } from "../utils/formatters";

// Approve / reject / suspend / reinstate buttons for one business.
// Reject and suspend ask for a reason that the owner will see.
export default function BusinessActions({ business, onChanged, compact = false }) {
  const [reasonFor, setReasonFor] = useState(null); // "reject" | "suspend"
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);

  const status = business.approvalStatus;

  const run = async (action) => {
    setBusy(true);

    try {
      await action();
      toast.success("Updated.");
      setReasonFor(null);
      setReason("");
      onChanged?.();
    } catch (error) {
      toast.error(getMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const small = compact ? "py-1.5 px-3 text-xs" : "";

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["pending", "rejected", "suspended"].includes(status) && (
          <button
            className={`btn-primary ${small}`}
            disabled={busy}
            onClick={() => run(() => (status === "suspended" ? adminApi.reinstate(business.id) : adminApi.approve(business.id)))}
          >
            {status === "suspended" ? <Play size={14} /> : <Check size={14} />}
            {status === "suspended" ? "Reinstate" : "Approve"}
          </button>
        )}

        {status === "pending" && (
          <button className={`btn-secondary text-rose-600 ${small}`} disabled={busy} onClick={() => setReasonFor("reject")}>
            <X size={14} /> Reject
          </button>
        )}

        {status === "approved" && (
          <button className={`btn-secondary text-rose-600 ${small}`} disabled={busy} onClick={() => setReasonFor("suspend")}>
            <Pause size={14} /> Suspend
          </button>
        )}
      </div>

      {reasonFor && (
        <form
          className="mt-3 space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            run(() => (reasonFor === "reject" ? adminApi.reject(business.id, reason) : adminApi.suspend(business.id, reason)));
          }}
        >
          <textarea
            className="input"
            rows={2}
            required
            minLength={5}
            autoFocus
            placeholder={reasonFor === "reject" ? "Reason shown to the owner, e.g. phone number could not be verified" : "Reason shown to the owner"}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          />
          <div className="flex gap-2">
            <button type="button" className="btn-secondary py-2" onClick={() => setReasonFor(null)}>Cancel</button>
            <button className="btn-primary bg-rose-600 py-2 hover:bg-rose-700" disabled={busy}>
              Confirm {reasonFor}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
