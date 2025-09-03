import SHA256 from 'crypto-js/sha256';

// 🔹 Hash user_id
export const hashUserId = (id) => SHA256(id).toString();

// 🔹 Push event to GTM dataLayer
export const logEvent = (eventName, params = {}) => {
  if (!window.dataLayer) window.dataLayer = [];
  
  const eventPayload = {
    event: eventName,
    ...params
  };

  window.dataLayer.push(eventPayload);
  console.log("GTM Event:", eventName, params);
};

// 🔹 Set user ID for GTM
export const setUserId = (userId) => {
  if (!window.dataLayer) window.dataLayer = [];
  window.dataLayer.push({ user_id: userId });
  console.log("GTM user_id set:", userId);
};

// 🔹 Set user properties
export const setUserProperties = (props) => {
  if (!window.dataLayer) window.dataLayer = [];
  window.dataLayer.push({ ...props });
  console.log("GTM user properties set:", props);
};

// 🔹 Reset user (on logout)
export const resetUserData = () => {
  if (!window.dataLayer) window.dataLayer = [];
  const resetPayload = {
    user_id: null,
    login_status: 'logged_out',
    country_cd: null,
    language_cd: null
  };
  window.dataLayer.push(resetPayload);
  console.log("GTM user reset:", resetPayload);
};
