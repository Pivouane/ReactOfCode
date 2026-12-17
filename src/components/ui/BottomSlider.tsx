import React, { useCallback, useMemo, useState } from "react";
import "./BottomSlider.css";

type BottomSlideProps = {
  items: React.JSX.Element[];
  defaultIndex: number;
  loop?: boolean;
  onChange?: (e: BottomSlideChangeEvent) => void;
};

type BottomSlideChangeEvent = Partial<React.MouseEvent> & {
  newIndex: number;
};

function BottomSlider({ items, defaultIndex, loop = false, onChange }: BottomSlideProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const preActive = useMemo(() => items.slice(0, activeIndex), [items, activeIndex]);
  const postActive = useMemo(() => items.slice(activeIndex + 1), [items, activeIndex]);

  const previousIndex = useCallback(() => {
    let newIndex = activeIndex;
    if (activeIndex > 0) {
      newIndex = activeIndex - 1;
    } else if (loop) {
      newIndex = items.length - 1;
    }
    setActiveIndex(newIndex);
    onChange?.({
      newIndex,
    });
  }, [activeIndex]);
  const nextIndex = useCallback(() => {
    let newIndex = activeIndex;
    if (activeIndex < items.length - 1) {
      newIndex = activeIndex + 1;
    } else if (loop) {
      newIndex = 0;
    }
    setActiveIndex(newIndex);
    onChange?.({
      newIndex,
    });
  }, [activeIndex]);

  return (
    <div className="selector">
      <button onClick={previousIndex}>{"<"}</button>
      <div className="items">

      {preActive.map((item, index) => (
        <div
        key={"bottomslider-pre-section-" + index}
        onClick={(e) => {
          const newIndex = index;
          setActiveIndex(newIndex);
          onChange?.({
            ...e,
            newIndex,
          });
        }}
        className="preItem"
        >
          {item}
        </div>
      ))}
      <div className="activeItem">{items.at(activeIndex) ?? <div></div>}</div>
      {postActive.map((item, index) => (
        <div
        key={"bottomslider-post-section-" + index}
        onClick={(e) => {
          const newIndex = index + preActive.length + 1;
          setActiveIndex(newIndex);
            onChange?.({
              ...e,
              newIndex,
            });
          }}
          className="postItem"
          >
          {item}
        </div>
      ))}
      </div>
      <button onClick={nextIndex}>{">"}</button>
    </div>
  );
}

export default BottomSlider;
