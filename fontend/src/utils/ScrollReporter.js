import { useEffect, useRef, useState } from 'react';

const useScrollHeight = () => {
  const elementRef = useRef(null);
  const [scrollHeight, setScrollHeight] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (elementRef.current) {
      const currentScrollHeight = elementRef.current.scrollHeight;
      setScrollHeight(currentScrollHeight);
    }
  }, []);

  const toggleMenu = () => {
    if (elementRef.current) {
        if (isExpanded) {
            elementRef.current.style.maxHeight = null;
        } else {
            elementRef.current.style.maxHeight = `${scrollHeight}px`;
        }
        setIsExpanded(prevState => !prevState);
    }
  }

  return { elementRef, scrollHeight, toggleMenu };
};

export default useScrollHeight;
