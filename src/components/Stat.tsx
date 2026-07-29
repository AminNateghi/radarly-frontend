import { useEffect, useState } from "react";
import type { ResponseDto } from "../types/interfaces";
import "./Stat.css";

interface Props {
  data: ResponseDto;
}

export const Stat = ({ data }: Props) => {
  const [item, setItem] = useState<ResponseDto>(data);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItem(data);
  }, [data]);

  const getColor = (latency: number): string => {
    let result = "status-good";

    if (latency === 0) return "status-offline";
    if (latency <= 200) result = "status-very-good";
    else if (latency > 200 && latency <= 300) result = "status-good";
    else if (latency > 300 && latency <= 500) result = "status-normal";
    else if (latency > 500 && latency <= 1000) result = "status-slow";
    else if (latency > 1000) result = "status-very-slow";

    return result;
  };

  return (
    <div className="stat">
      <div className="title-container">
        <div className={item?.stats?.at(-1)?.status === 200 ? "latest-status online" : "latest-status offline"} />
        <div className="title">
          <a
            href={item.target.url}
            target="_blank"
            className="link"
            rel="noopener"
          >
            {item.target.name}
          </a>
        </div>
      </div>
      <div className="site-status">
        {item.stats.map((stat) => (
          <div
            key={stat.timestamp}
            title={`Latency: ${stat.latency}ms, Status: ${stat.status}, ${new Date(stat.timestamp).toLocaleString()}`}
            className={`box ${getColor(stat.latency)}`}
          ></div>
        ))}
      </div>
    </div>
  );
};
