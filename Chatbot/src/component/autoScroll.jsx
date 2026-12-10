import { useRef , useEffect } from "react";

  function useAutoScroll(dependencies) {
            let containerRef = useRef(null)

            useEffect(() => {
                let chatMessageElm = containerRef.current;
                if (chatMessageElm) {
                    chatMessageElm.scrollTop = chatMessageElm.scrollHeight;
                }
            }, [dependencies])

            return containerRef
        }

export default useAutoScroll        