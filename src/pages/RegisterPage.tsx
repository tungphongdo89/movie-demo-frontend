import { useForm } from "react-hook-form";
import { authApi } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

const schema = z.object({
    username: z.string()
        .min(3,"Username must be at least 3 characters"),
    password: z.string()
        .min(6,"Password must be at least 6 characters"),
    email: z.string()
        .email("Invalid email"),
    age: z
        .number()
        .min(1,"Age must be greater than 0"),
    address: z.string()
        .min(1,"Address is required")
});

export default function RegisterPage(){
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState:{errors}
    } = useForm({
        resolver: zodResolver(schema)
    });

    const signup = async(data:any)=>{
        await authApi.signup(data);
        toast.success("Account created successfully");
        navigate("/login");
    };

    return(
        <div className="max-w-md mx-auto mt-20">
            <div className="bg-gray-800 p-6 rounded">
                <h1 className="text-xl font-bold mb-4">Create Account</h1>
                <form onSubmit={handleSubmit(signup)} className="flex flex-col gap-3">
                    <div className="flex flex-col">
                        <input
                        {...register("username")}
                        placeholder="Username"
                        className="p-2 rounded text-black"
                        />
                        {errors.username && (
                        <p className="text-red-400 text-sm">
                            {errors.username.message}
                        </p>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <input
                        type="password"
                        {...register("password")}
                        placeholder="Password"
                        className="p-2 rounded text-black"
                        />
                        {errors.password && (
                        <p className="text-red-400 text-sm">
                            {errors.password.message}
                        </p>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <input
                        {...register("email")}
                        placeholder="Email"
                        className="p-2 rounded text-black"
                        />

                        {errors.email && (
                        <p className="text-red-400 text-sm">
                            {errors.email.message}
                        </p>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <input
                        type="number"
                        {...register("age",{valueAsNumber:true})}
                        placeholder="Age"
                        className="p-2 rounded text-black"
                        />

                        {errors.age && (
                        <p className="text-red-400 text-sm">
                            {errors.age.message}
                        </p>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <input
                        {...register("address")}
                        placeholder="Address"
                        className="p-2 rounded text-black"
                        />

                        {errors.address && (
                        <p className="text-red-400 text-sm">
                            {errors.address.message}
                        </p>
                        )}
                    </div>
                    <button type="submit" className="bg-green-500 p-2 rounded mt-2">
                        Register
                    </button>
                </form>
            </div>
        </div>

    );
}