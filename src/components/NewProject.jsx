import {useRef} from "react"
import Input from "./Input";

export default function NewProject({onSaveProject}) {
 
    const titleRef = useRef();
    const descRef = useRef();
    const dateRef = useRef();

    function handleSaveProject() {
        const id = Math.random();
        const title = titleRef.current.value;
        const description = descRef.current.value;
        const dueDate = dateRef.current.value;

        // Validation

        //

        onSaveProject({id, title, description, dueDate})
    }

    return (
        <div className="w-[35rem] mt-16">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li><button className="text-stone-800 hover:text-stone-950 cursor-pointer">Cancel</button></li>
                <li><button onClick={handleSaveProject} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950 cursor-pointer">Save</button></li>
            </menu>
            <div>

                <Input ref={titleRef} label="Title"></Input>
                <Input ref={descRef} label="Description" isTextarea={true}></Input>
                <Input ref={dateRef} label="Due Date " type="date"></Input>
            
            </div>
        </div>
    );
}