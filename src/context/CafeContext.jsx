import React, { useCallback, useMemo, useState } from 'react';
import { CafeContext } from './useCafe';

export function CafeProvider({ children }) {
  const [trayItems, setTrayItems] = useState([]);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [inspectedItem, setInspectedItem] = useState(null);
  const [reservationState, setReservationState] = useState({
    isOpen: false,
    presetPass: 'day-pass',
  });
  const [legalDoc, setLegalDoc] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(window.__lumeToastTimer);
    window.__lumeToastTimer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const addToTray = useCallback(
    (item, options = {}) => {
      const temperature = options.temperature ?? (item.customizable ? 'Hot' : 'Fresh');
      const milk = options.milk ?? (item.customizable ? 'Oat Milk' : null);
      const lineKey = `${item.id}::${temperature}::${milk ?? 'std'}`;

      setTrayItems((prev) => {
        const existing = prev.find((entry) => entry.lineKey === lineKey);
        if (existing) {
          return prev.map((entry) =>
            entry.lineKey === lineKey
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [
          ...prev,
          {
            lineKey,
            id: item.id,
            name: item.name,
            priceValue: item.priceValue,
            price: item.price,
            image: item.image,
            fallbackImage: item.fallbackImage,
            temperature,
            milk,
            quantity: 1,
          },
        ];
      });

      showToast(`Added ${item.name} to tasting tray.`);
    },
    [showToast]
  );

  const updateTrayQuantity = useCallback((lineKey, delta) => {
    setTrayItems((prev) =>
      prev
        .map((entry) =>
          entry.lineKey === lineKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromTray = useCallback((lineKey) => {
    setTrayItems((prev) => prev.filter((entry) => entry.lineKey !== lineKey));
  }, []);

  const clearTray = useCallback(() => {
    setTrayItems([]);
  }, []);

  const openReservation = useCallback((presetPass = 'day-pass') => {
    setReservationState({ isOpen: true, presetPass });
  }, []);

  const closeReservation = useCallback(() => {
    setReservationState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const trayCount = useMemo(
    () => trayItems.reduce((sum, item) => sum + item.quantity, 0),
    [trayItems]
  );

  const traySubtotal = useMemo(
    () => trayItems.reduce((sum, item) => sum + item.priceValue * item.quantity, 0),
    [trayItems]
  );

  const value = useMemo(
    () => ({
      trayItems,
      trayCount,
      traySubtotal,
      isTrayOpen,
      setIsTrayOpen,
      addToTray,
      updateTrayQuantity,
      removeFromTray,
      clearTray,
      inspectedItem,
      setInspectedItem,
      reservationState,
      openReservation,
      closeReservation,
      legalDoc,
      setLegalDoc,
      toastMessage,
      showToast,
    }),
    [
      trayItems,
      trayCount,
      traySubtotal,
      isTrayOpen,
      addToTray,
      updateTrayQuantity,
      removeFromTray,
      clearTray,
      inspectedItem,
      reservationState,
      openReservation,
      closeReservation,
      legalDoc,
      toastMessage,
      showToast,
    ]
  );

  return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>;
}
