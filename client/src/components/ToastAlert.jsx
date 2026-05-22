import { useEffect, useState } from "react";

const toastIcons = {
  success: "✅",
  danger: "⚠️",
  warning: "💡",
  info: "✨"
};

const toastTitles = {
  success: "Success",
  danger: "Oops!",
  warning: "Heads up",
  info: "Notice"
};

function ToastAlert() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;

    const handleToast = (event) => {
      const detail = event.detail || {};
      setToast({
        id: Date.now(),
        message: detail.message || "Something happened.",
        type: detail.type || "info"
      });

      clearTimeout(timer);
      timer = setTimeout(() => {
        setToast(null);
      }, detail.duration || 3200);
    };

    window.addEventListener("app-toast", handleToast);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("app-toast", handleToast);
    };
  }, []);

  if (!toast) {
    return null;
  }

  return (
    <div className="toast-alert-wrap" role="status" aria-live="polite">
      <div className={`toast-alert toast-alert-${toast.type}`} key={toast.id}>
        <div className="toast-alert-icon">
          {toastIcons[toast.type] || toastIcons.info}
        </div>
        <div>
          <strong>{toastTitles[toast.type] || toastTitles.info}</strong>
          <p>{toast.message}</p>
        </div>
        <button
          type="button"
          className="toast-alert-close"
          aria-label="Close notification"
          onClick={() => setToast(null)}
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default ToastAlert;
