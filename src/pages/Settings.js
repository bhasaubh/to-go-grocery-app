import { useApp } from "../context/AppContext";

function Settings() {
  const { user, setUser, notificationsEnabled, setNotificationsEnabled } = useApp();

  function updateBudget(e) {
    setUser({ ...user, budget: e.target.value });
  }

  return (
    <div className="page">
      <h2>Settings</h2>

      <label>
        Monthly Budget:
        <input value={user?.budget || ""} onChange={updateBudget} />
      </label>

      <label>
        <input
          type="checkbox"
          checked={notificationsEnabled}
          onChange={() => setNotificationsEnabled(!notificationsEnabled)}
        />
        Enable Expiry Notifications
      </label>
    </div>
  );
}

export default Settings;
