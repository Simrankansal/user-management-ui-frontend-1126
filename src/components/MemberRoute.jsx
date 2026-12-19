/** Child routes for portal members only (not admin). */
import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser, isAppAdmin } from "../utils/permissions";

function MemberRoute() {
  const user = getStoredUser();

  if (isAppAdmin(user)) {
    return <Navigate to="/admin/notifications" replace />;
  }

  return <Outlet />;
}

export default MemberRoute;
