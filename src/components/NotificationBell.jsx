import React, { useState, useEffect } from 'react';
import { FaBell } from 'react-icons/fa';
import API from '../api';
import { useSocket } from '../context/SocketContext';

export default function NotificationBell({ userId }) {
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const socket = useSocket();

  useEffect(() => {
    fetchNotifications();
    
    if (socket) {
      socket.on('new-notification', () => fetchNotifications());
      return () => socket.off('new-notification');
    }
  }, [socket]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/notifications');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const markAsRead = async (id) => {
    await API.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setShowDropdown(!showDropdown)} style={{ background: 'none', color: 'var(--text-light)' }}>
        <FaBell size={20} />
        {unreadCount > 0 && (
          <span style={{ position: 'absolute', top: -5, right: -10, background: '#dc3545', borderRadius: '50%', padding: '2px 6px', fontSize: '12px' }}>
            {unreadCount}
          </span>
        )}
      </button>
      
      {showDropdown && (
        <div style={{ position: 'absolute', top: '40px', right: 0, width: '300px', background: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', zIndex: 1000, maxHeight: '400px', overflowY: 'auto' }}>
          {notifications.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center' }}>No notifications</div>
          ) : (
            notifications.map(notif => (
              <div key={notif._id} onClick={() => markAsRead(notif._id)} style={{ padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer', background: notif.read ? 'white' : '#f0f7ff' }}>
                <strong>{notif.sender?.username}</strong> {notif.type === 'task_assigned' ? 'assigned you a task' : notif.type === 'comment_added' ? 'commented on your task' : 'invited you to a project'}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}