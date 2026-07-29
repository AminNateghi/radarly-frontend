import { CircleQuestionMarkIcon, RefreshCwIcon } from "lucide-react";
import "./Header.css";
import { useState } from "react";
import { HeaderGuide } from "./HeaderGuide";

interface Props {
  onPressRefresh: () => void;
}
export const Header = ({ onPressRefresh }: Props) => {
  const [visibleGuide, setVisibleGuide] = useState<boolean>(false);

  return (
    <>
      <div id="header">
        <div className="title">Status internet connection from Iran</div>

        <div className="actions">
          <div
            className="btn-action"
            onClick={() => setVisibleGuide((prev) => !prev)}
          >
            <CircleQuestionMarkIcon size={16} />
          </div>

          <div className="btn-action" onClick={() => onPressRefresh()}>
            <RefreshCwIcon size={16} />
          </div>
        </div>
      </div>
      <HeaderGuide visible={visibleGuide} />
    </>
  );
};
