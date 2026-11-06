import { useEffect, useState } from "react";
import { site } from "../data/content";

const fmt = () =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timezone })
    .format(new Date())
    .replace(" ", "")
    .toLowerCase();

export default function Clock() {
  const [time, setTime] = useState(fmt);

  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {time} in {site.location}
    </span>
  );
}
