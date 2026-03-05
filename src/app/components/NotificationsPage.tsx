import { Bell, Check, AlertCircle, CheckCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function NotificationsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      title: "Entry Approved",
      message: "Your missing entry request for Feb 17 has been approved.",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "pending",
      title: "Entry Under Review",
      message: "Your missing entry request for Feb 18 is being reviewed by your manager.",
      time: "5 hours ago",
      read: false,
    },
    {
      id: 3,
      type: "info",
      title: "Reminder",
      message: "Don't forget to submit your timesheet for this week.",
      time: "1 day ago",
      read: true,
    },
  ]);

  // Detect dark mode from parent
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    setDarkMode(document.documentElement.classList.contains("dark"));
    return () => observer.disconnect();
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Check className="w-5 h-5 text-green-600" />;
      case "pending":
        return <Bell className="w-5 h-5 text-amber-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getIconBg = (type: string, read: boolean) => {
    if (darkMode) {
      switch (type) {
        case "success":
          return read ? "bg-green-900/20" : "bg-green-900/40";
        case "pending":
          return read ? "bg-amber-900/20" : "bg-amber-900/40";
        default:
          return read ? "bg-blue-900/20" : "bg-blue-900/40";
      }
    }
    switch (type) {
      case "success":
        return "bg-green-50";
      case "pending":
        return "bg-amber-50";
      default:
        return "bg-blue-50";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-4xl mx-auto"
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-6 flex items-end justify-between"
      >
        <div>
          <h2 className={`text-2xl font-bold mb-1 ${darkMode ? "text-[#F8FAFC]" : "text-[#0F172A]"}`}>
            Notifications
          </h2>
          <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Stay updated with your latest activities
          </p>
        </div>

        {unreadCount > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={markAllRead}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              darkMode
                ? "bg-teal-500/20 text-teal-300 hover:bg-teal-500/30"
                : "bg-teal-50 text-teal-700 hover:bg-teal-100"
            }`}
          >
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </motion.button>
        )}
      </motion.div>

      {/* Unread Badge */}
      <AnimatePresence>
        {unreadCount > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-4 overflow-hidden"
          >
            <div className={`rounded-xl px-4 py-3 flex items-center gap-3 ${
              darkMode
                ? "bg-blue-900/20 border border-blue-800/30"
                : "bg-blue-50 border border-blue-200"
            }`}>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"
              />
              <p className={`text-sm font-medium ${darkMode ? "text-blue-300" : "text-blue-800"}`}>
                You have {unreadCount} unread notification{unreadCount > 1 ? "s" : ""}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notifications List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {notifications.map((notification, index) => (
            <motion.div
                key={notification.id}
                layout
                initial={{ opacity: 0, x: -30, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                }}
                whileHover={{ scale: 1.01, y: -2 }}
                onClick={() => markAsRead(notification.id)}
                className={`flex gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                  notification.read
                    ? darkMode
                      ? "bg-[#1E293B] border-[#334155]"
                      : "bg-white border-[#E5E7EB]"
                    : darkMode
                    ? "bg-blue-900/20 border-blue-800/30"
                    : "bg-blue-50/50 border-blue-200"
                }`}
              >
                <motion.div
                  initial={{ rotate: -15, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{
                    delay: 0.2 + index * 0.08,
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                  }}
                  className={`p-3 rounded-xl ${getIconBg(notification.type, notification.read)} flex-shrink-0 h-fit`}
                >
                  {getIcon(notification.type)}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1 gap-2">
                    <h4 className={`font-semibold ${darkMode ? "text-[#F8FAFC]" : "text-[#0F172A]"}`}>
                      {notification.title}
                    </h4>
                    <AnimatePresence>
                      {!notification.read && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 20 }}
                          className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0 shadow-lg shadow-blue-500/50"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                  <p className={`text-sm mb-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    {notification.message}
                  </p>
                  <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
                    {notification.time}
                  </p>
                </div>
              </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
