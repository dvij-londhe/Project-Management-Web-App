import { createPortal } from "react-dom";
import { useImperativeHandle, useRef } from "react";
import Button from "./Button";

export default function Modal({children, ref}) {

    const dialog = useRef();
    
    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        }
    })

    return createPortal((
        <dialog className="backdrop:bg-stone-900/90 py-4 px-8 rounded-md shadow-md m-auto" ref={dialog}>
            {children}
            <form method="dialog" className="mt-4 text-right">
                <Button>Close</Button>
            </form>
        </dialog>
    ), document.getElementById("modal-root"));
}