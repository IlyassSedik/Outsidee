import { useState } from "react";

export type WidgetId =
  | "myActions"
  | "supportRequest"
  | "alertsByType"
  | "alertsByCategory"
  | "applications"
  | "reality";

type WidgetState = Record<WidgetId, boolean>;

const DEFAULT_WIDGET_STATE: WidgetState = {
  myActions: true,
  supportRequest: true,
  alertsByType: true,
  alertsByCategory: true,
  applications: true,
  reality: true,
};

export function useUserWidgets() {
  const [visibleWidgets, setVisibleWidgets] = useState<WidgetState>(
    () => DEFAULT_WIDGET_STATE
  );

  const setWidgetVisible = (id: WidgetId, visible: boolean) => {
    setVisibleWidgets((prev) => ({
      ...prev,
      [id]: visible,
    }));
  };

  return { visibleWidgets, setWidgetVisible };
}

