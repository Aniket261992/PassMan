import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";

const Manager = () => {

    const ref = useRef()
    const refip = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])


    useEffect(() => {
        let pwd = localStorage.getItem("passwords")
        if (pwd) {
            setPasswordArray(JSON.parse(pwd))
        }
    }, [])

    const showpass = () => {
        if (ref.current.src.includes("icons/eye.png")) {
            ref.current.src = "icons/eyecross.png"
            refip.current.type = "text"
        } else {
            ref.current.src = "icons/eye.png"
            refip.current.type = "password"
        }
    }

    const HandleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const savePass = () => {
        setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
        localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
        console.log([...passwordArray, { ...form, id: uuidv4() }])
        toast("Password Saved!");
    }

    const copyContent = (i) => {
        navigator.clipboard.writeText(i)
        toast("Copied text!");

    }

    const editForm = (id) => {
        setPasswordArray(passwordArray.filter((item) => item.id != id))
        setForm(passwordArray.filter((item) => item.id === id)[0])
    }

    const deleteForm = (id) => {
        let c = confirm("Are you sure you want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter((item) => item.id != id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item) => item.id != id)))
            toast("Password Deleted!");
        }

    }

    return (
        <>
            <ToastContainer />
            <div className='relative w-full flex'>
                <div className=" absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#a855f733_1px,transparent_1px),linear-gradient(to_bottom,#a855f733_1px,transparent_1px)] bg-size-[14px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30">
                </div>
                <div className='relative z-10 flex flex-col text-white w-full opacity-100 justify-center items-center gap-10'>
                    <h1 className='font-extrabold text-3xl text-center'>Your own Password Manager!</h1>
                    <div className="flex flex-col md:flex-row gap-3 items-center">
                        <span className='text-purple-500' >Enter Website name:</span>
                        <input value={form.site} type="text" id='ip1' name='site' className='w-90 bg-white text-black mx-auto left-200 rounded-2xl align-text-top px-2' placeholder='Enter Website name' onChange={HandleChange} />
                    </div>
                    <div className="relative flex flex-col md:flex-row gap-3 items-center">
                        <span className='text-purple-500' >Enter username:</span>
                        <input value={form.username} type="text" id='ip2' name='username' className='w-90 bg-white text-black mx-auto left-200 rounded-2xl align-text-top px-2' placeholder='Enter username' onChange={HandleChange} />
                        <span className='text-purple-500' >Enter password:</span>
                        <div className="relative flex items-center gap-2">
                            <input value={form.password} ref={refip} type="password" id='ip3' name='password' className='w-90 bg-white text-black mx-auto left-200 rounded-2xl align-text-top px-2' placeholder='Enter password' onChange={HandleChange} />
                            <img ref={ref} src="icons/eye.png" alt="" className="absolute w-5 h-5 cursor-pointer right-2" onClick={showpass} />
                        </div>
                    </div>
                    <div>
                        <button className='flex justify-center items-center bg-purple-300 text-black w-40 left-2 rounded-full cursor-pointer font-bold hover:bg-purple-500' onClick={savePass}>
                            <lord-icon
                                src="https://cdn.lordicon.com/vjgknpfx.json"
                                trigger="hover"
                                stroke="bold"
                                colors="primary:#6c16c7,secondary:#6c16c7">
                            </lord-icon>
                            Add Password
                        </button>
                    </div>
                    <div className='flex w-full justify-center flex-col text-white items-center gap-10'>
                        <h1 className='text-purple-500 font-extrabold text-3xl'>&lt;Your Saved Passwords&gt;</h1>
                        {passwordArray.length === 0 && <div>No Passwords to Show</div>}
                        {passwordArray.length != 0 &&
                            <div className='flex w-full justify-center overflow-x-auto'>
                                <table className="table-auto  min-w-175 text-black">
                                    <thead className=' bg-purple-700'>
                                        <tr>
                                            <th>Website</th>
                                            <th>Username</th>
                                            <th>Password</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className=' bg-purple-300'>
                                        {passwordArray.map((item, index) => {

                                            return <tr key={index}>
                                                <td className='text-center border border-black w-12 text-2xl'>
                                                    <div className='flex justify-center items-center gap-2'>
                                                        <span ><a href={item.site} target='_blank'>{item.site}</a></span>
                                                        <span className='justify-center items-center mt-1.5 cursor-pointer' onClick={() => copyContent(item.site)}><lord-icon
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon></span>
                                                    </div>
                                                </td>
                                                <td className='text-center border border-black w-32 text-2xl'>
                                                    <div className='flex justify-center items-center mx-2 gap-2'>
                                                        <span>{item.username}</span>
                                                        <span className='justify-center items-center mt-1.5 cursor-pointer' onClick={() => copyContent(item.username)}><lord-icon
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon></span>
                                                    </div>
                                                </td>
                                                <td className='text-center border border-black w-32 text-2xl'>
                                                    <div className='flex justify-center items-center gap-2'>
                                                        <span >{item.password}</span>
                                                        <span className='justify-center items-center mt-1.5 cursor-pointer' onClick={() => copyContent(item.password)}><lord-icon
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon></span>
                                                    </div>
                                                </td>
                                                <td className='text-center border border-black w-32 text-2xl'>
                                                    <div className='flex justify-center items-center gap-2'>
                                                        <span className='Delete justify-center items-center mt-1.5 cursor-pointer' onClick={() => deleteForm(item.id)}><lord-icon
                                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                                            colors="primary:#121331,secondary:#000000"
                                                            trigger="hover"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon></span>
                                                        <span className='Edit justify-center items-center mt-1.5 cursor-pointer' onClick={() => editForm(item.id)}><lord-icon
                                                            src="https://cdn.lordicon.com/fikcyfpp.json"
                                                            colors="primary:#121331,secondary:#000000"
                                                            trigger="hover"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon></span>
                                                    </div>
                                                </td>
                                            </tr>
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        }
                    </div>
                </div>
            </div>

        </>
    )
}

export default Manager
