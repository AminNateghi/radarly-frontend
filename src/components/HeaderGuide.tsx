import "./HeaderGuide.css";

interface Props {
  visible: boolean;
}

export const HeaderGuide = ({ visible }: Props) => {
  return (
    <>
      {visible && (
        <>
          <div className="guide">
            <div className="item">
              <div className="box status-offline"></div>
              <div className="caption">{`Offline`}</div>
            </div>
            <div className="item">
              <div className="box status-very-good"></div>
              <div className="caption">{`Very good <200ms`}</div>
            </div>
            <div className="item">
              <div className="box status-good"></div>
              <div className="caption">{`Good <300ms`}</div>
            </div>
            <div className="item">
              <div className="box status-normal"></div>
              <div className="caption">{`Normal <500ms`}</div>
            </div>
            <div className="item">
              <div className="box status-slow"></div>
              <div className="caption">{`Slow <1000ms`}</div>
            </div>
            <div className="item">
              <div className="box status-very-slow"></div>
              <div className="caption">{`Very slow >1000ms`}</div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
