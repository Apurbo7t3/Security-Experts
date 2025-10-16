import axios from 'axios';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';

const Cards = () => {

    const [user,setUser]=useState([]);

    useEffect(()=>{
        axios.get('./experts.json')
        .then((res)=>setUser(res.data))
        .catch((err)=>console.log(err))
    },[]);

    const [experts,setExperts]=useState([]);

    const addExpert=(id)=>{
        const expert=user.find((emp)=>emp.id===id);
        if (!expert) return;
        if(!experts.find((emp)=>emp.id===id)){
            setExperts([...experts,expert]);
        }
    }

    const totalCost=()=>{
        let total=experts.reduce(
            (cnt,exp)=>cnt +=exp.salary,0);
            return total;
    }

    return (
        <div className='flex mt-5'>

            {/* if user exists */}
            {user.length != 0 ? 
            <div className='grid grid-cols-3 gap-4 mr-[22%]'>
                {user.map(
                (emp)=>(
                <div className='bg-gray-100 rounded-md shadow-md flex flex-col justify-center items-center gap-3 p-5'>
                    {/* img part */}
                    <div className='w-28 h-28 rounded-full overflow-hidden m-4'>
                        <img className='object-cover w-full h-full' src={emp.img} alt="" />
                    </div>
                    {/* name part */}
                    <div className='mx-5'>
                        <p className='text-xl'>{emp.name}</p>
                    </div>

                    {/* age part */}
                    <div className=''>
                        <p><span className='font-bold'>Age:</span> <span> {emp.age}</span></p> 
                    </div>

                    {/* designation part */}
                    <div>
                        <p>
                            <span className='font-semibold'>Designation: </span>
                            <span>{emp.designation}</span>
                        </p>
                    </div>

                    {/* Address part */}

                    <div>
                        <p>
                            <span className='font-semibold'>
                                Address: </span>
                            <span>
                                 {emp.address}
                            </span>
                        </p>
                    </div>
                    
                    {/* salary part */}
                    <div>
                        <span className='font-semibold'>Salary: </span>
                        <span>${emp.salary}</span>
                    </div>

                    {/* Add button */}
                    <button onClick={()=>addExpert(emp.id)} className='flex gap-2 bg-blue-500 text-white p-2 rounded-md mx-4 my-2'>
                        <ShoppingCart />
                        Add to List
                    </button>
                </div>
                )
                )
            }
            </div>
            :
            <div>
                <p>No user to show</p>
            </div>
            }


            <div className='bg-gray-100 w-1/5 fixed overflow-y-scroll right-5 max-h-[60%] rounded-md shadow-md flex flex-1 flex-col justify-top items-center gap-3 p-5'>
                <p className='text-xl'>Expert added: <span>{experts.length}</span></p>
                <p className='text-xl'>Total cost: $<span>{totalCost()}</span></p>
                {
                    experts.map((exp)=>(
                            <div className='w-full rounded-md flex gap-2 bg-white'>
                                <div className='w-16 h-16 overflow-hidden'>
                                    <img className='w-full h-full' src={exp.img} alt="" />
                                </div>
                                <div className='flex justify-center items-center'>
                                    <p className='text-center font-medium'>{exp.name}</p>
                                </div>
                            </div>
                        )
                    )
                }


                <button className='bg-blue-500 text-white font-medium rounded-md py-2 w-full'>Confirm List</button>
            </div>

        </div>
    );
};

export default Cards;