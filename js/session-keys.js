// Session-only BYOK storage for KitchenTable.
//
// The shared runtime keeps saved AI provider setups (keys included) in localStorage and,
// on loopback hosts, in a 180-day cookie (runtime/byok.js). KitchenTable promises that a
// visitor's key lives only as long as the browser tab. Without editing the runtime, this
// module redirects the runtime's one profile-store key from localStorage to
// sessionStorage and drops its loopback cookie. Install it before the runtime loads.
//
// The key still never leaves the browser except to the router the visitor picks.

export const PROFILE_STORE_KEY = "nsweb-byok-profiles-v1";
export const PROFILE_COOKIE = "nsweb_byok_profiles_v1";

/**
 * Remove the profile cookie from a cookie header string.
 *
 * :param header: A document.cookie string.
 * :return: The same string without the profile cookie.
 */
export function stripProfileCookie(header) {
  return String(header || "")
    .split("; ")
    .filter((part) => part && !part.startsWith(`${PROFILE_COOKIE}=`))
    .join("; ");
}

/**
 * Redirect the runtime's BYOK profile store to sessionStorage and block its cookie.
 *
 * :param win: The window (or a stand-in with localStorage, sessionStorage, document).
 * :return: True when installed, false when storage is unavailable.
 */
export function installSessionOnlyKeys(win) {
  let local;
  let session;
  try {
    local = win.localStorage;
    session = win.sessionStorage;
  } catch {
    return false;
  }
  if (!local || !session || win.__kitchentableSessionKeys) {
    return Boolean(win && win.__kitchentableSessionKeys);
  }
  // Forget any profile an older visit or another local site left behind.
  try { local.removeItem(PROFILE_STORE_KEY); } catch {}

  const proto = Object.getPrototypeOf(local);
  const getItem = proto.getItem;
  const setItem = proto.setItem;
  const removeItem = proto.removeItem;
  proto.getItem = function getItemSessionOnly(key) {
    if (this === local && key === PROFILE_STORE_KEY) {
      return getItem.call(session, key);
    }
    return getItem.call(this, key);
  };
  proto.setItem = function setItemSessionOnly(key, value) {
    if (this === local && key === PROFILE_STORE_KEY) {
      return setItem.call(session, key, value);
    }
    return setItem.call(this, key, value);
  };
  proto.removeItem = function removeItemSessionOnly(key) {
    if (this === local && key === PROFILE_STORE_KEY) {
      return removeItem.call(session, key);
    }
    return removeItem.call(this, key);
  };

  const doc = win.document;
  const DocProto = doc && Object.getPrototypeOf(Object.getPrototypeOf(doc));
  const descriptor = DocProto && (Object.getOwnPropertyDescriptor(DocProto, "cookie")
    || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(doc), "cookie"));
  if (doc && descriptor && descriptor.get && descriptor.set) {
    // Expire a cookie an earlier visit may have left.
    descriptor.set.call(doc, `${PROFILE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`);
    Object.defineProperty(doc, "cookie", {
      configurable: true,
      get() {
        return stripProfileCookie(descriptor.get.call(doc));
      },
      set(value) {
        if (String(value).startsWith(`${PROFILE_COOKIE}=`)) {
          descriptor.set.call(doc, `${PROFILE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`);
          return;
        }
        descriptor.set.call(doc, value);
      },
    });
  }
  win.__kitchentableSessionKeys = true;
  return true;
}
