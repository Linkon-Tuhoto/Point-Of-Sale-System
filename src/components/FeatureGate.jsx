import { Link } from "react-router-dom";
import { Lock, Sparkles } from "lucide-react";

import { useBusiness } from "../context/BusinessContext";


export default function FeatureGate({ feature, title, description, children }) {
  const { can, role, plan, featureLabels } = useBusiness();

  if (can(feature)) return children;

  return (
    <div className="panel mx-auto mt-10 max-w-xl p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
        <Lock size={26} />
      </div>

      <h1 className="text-xl font-bold text-ink">{title || featureLabels[feature] || "Upgrade required"}</h1>

      <p className="mt-2 text-sm text-muted">
        {description ||
          `${featureLabels[feature] || "This feature"} is not included in your ${plan?.name || "current"} plan.`}
      </p>

      {role === "owner" ? (
        <Link to="/billing" className="btn-primary mt-6 inline-flex">
          <Sparkles size={16} /> See plans
        </Link>
      ) : (
        <p className="mt-6 text-sm text-slate-500">Ask the business owner to upgrade the plan.</p>
      )}
    </div>
  );
}
