import {useRef} from "react"
import Input from "./Input";
import Modal from "./Modal";

export default function NewProject({onSaveProject, onCancel}) {
 
    const titleRef = useRef();
    const descRef = useRef();
    const dateRef = useRef();
    const dialogRef = useRef();

    function handleSaveProject() {
        const id = Math.random();
        const title = titleRef.current.value;
        const description = descRef.current.value;
        const dueDate = dateRef.current.value;

        // Validation
        if(title.trim() === "" || description.trim() === "" || dueDate.trim() === "" ){
            dialogRef.current.open();
            return;
        }

        //

        onSaveProject({id, title, description, dueDate})
    }

    return (
        <>
            <Modal ref={dialogRef}>
                <h2 className="text-xl font-bold text-stone-500 my4">Invalid Input</h2>
                <p className="text-stone-400 mb-4">  Please Enter All Details</p>
            </Modal>
            <div className="w-[35rem] mt-16 ">
                <menu className="flex items-center justify-end gap-4 my-4">
                    <li><button onClick={onCancel} className="text-stone-800 hover:text-stone-950 cursor-pointer mybtn">Cancel</button></li>
                    <li><button onClick={handleSaveProject} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950 cursor-pointer mybtn">Save</button></li>
                </menu>
                <div>

                    <Input ref={titleRef} label="Title"></Input>
                    <Input ref={descRef} label="Description" isTextarea={true}></Input>
                    <Input ref={dateRef} label="Due Date " type="date"></Input>
                
                </div>
            </div>
        </>
    );
}