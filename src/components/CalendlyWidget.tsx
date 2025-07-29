import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const CALENDLY_URL = "https://calendly.com/laiba-masood-bitsol/new-meeting";

declare global {
  interface Window {
    Calendly?: any;
  }
}

const CalendlyWidget = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [scheduled, setScheduled] = useState(false);
  const [key, setKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = "";
    setScheduled(false);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => {
      if (window.Calendly) {
        window.Calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: ref.current,
          prefill: {},
          utm: {},
        });
      }
    };
    document.body.appendChild(script);

    const messageHandler = (e: MessageEvent) => {
      if (typeof e.data === "object" && e.data.event === "calendly.event_scheduled") {
        setScheduled(true);
      }
    };
    window.addEventListener("message", messageHandler);

    return () => {
      document.body.removeChild(script);
      window.removeEventListener("message", messageHandler);
    };
  }, [key]);

  return (
    <div>
      {scheduled && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Booking Confirmed!</h2>
          <button
            className="btn btn-primary mr-4"
            onClick={() => navigate("/")}
          >
            Go to Home
          </button>
          <button
            className="btn btn-outline"
            onClick={() => {
              setScheduled(false);
              setKey((prev) => prev + 1);
            }}
          >
            Schedule Another Booking
          </button>
        </div>
      )}
      <div
        key={key}
        ref={ref}
        style={{
          minWidth: 320,
          height: 900, 
        }}
      />
    </div>
  );
};

export default CalendlyWidget;
