import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { signupPatient, SignupPatientRequest } from "@/lib/api";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import FormMessage from "@/components/ui/FormMessage";
import UnauthenticatedRoute from "@/components/UnauthenticatedRoute";
import heroMedical from "@/assets/hero-medical.jpg";

interface SignupFormInputs {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "patient";
}

const PatientSignup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formMessage, setFormMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<SignupFormInputs>({
    defaultValues: { role: "patient" },
  });

  const mutation = useMutation({
    mutationFn: (data: SignupPatientRequest) => signupPatient(data),
    onSuccess: () => {
      setFormMessage({ type: "success", text: "Signup successful!" });
      reset();
      setTimeout(() => {
        navigate("/patient-login");
      }, 1500);
    },
    onError: (error: any) => {
      setFormMessage({ type: "error", text: error.message || "Signup failed" });
      console.error(error.message || "Signup failed");
    },
  });

  // Clear form message on any input change
  const handleInputChange = () => {
    if (formMessage) setFormMessage(null);
  };

  const onSubmit: SubmitHandler<SignupFormInputs> = (data) => {
    if (data.password !== data.confirmPassword) {
      setFormMessage({ type: "error", text: "Passwords do not match" });
      return;
    }
    mutation.mutate({
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    });
  };

  return (
    <UnauthenticatedRoute>
      <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroMedical})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.7)", // Optional: darken for contrast
          }}
          aria-hidden="true"
        />
        {/* Optional overlay for extra contrast */}
        <div className="absolute inset-0 bg-black/40 z-0" aria-hidden="true" />

        {/* Signup box */}
        <div className="relative z-10 w-full max-w-md mx-auto bg-white/90 rounded-xl shadow-lg p-8">
          {/* Back to Home Link styled extra small and above the title */}
          <Link to="/" className="text-primary font-medium hover:underline flex items-center gap-1 text-xs py-0.5 px-1.5 mb-2 w-fit">
            <ArrowLeft className="w-3 h-3" />
            Home
          </Link>
          <h2 className="text-2xl font-bold mb-6 text-center">Patient Sign Up</h2>
          <FormMessage type={formMessage?.type || "error"} message={formMessage?.text || null} />
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                {...register("name", { required: "Name is required" })}
                disabled={mutation.isPending}
                onChange={handleInputChange}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                className="w-full border rounded px-3 py-2"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                    message: "Invalid email address",
                  },
                })}
                disabled={mutation.isPending}
                onChange={handleInputChange}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block mb-1 font-medium">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full border rounded px-3 py-2 pr-10"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  disabled={mutation.isPending}
                  onChange={handleInputChange}
                />
                <button
                  type="button"
                  tabIndex={0}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={mutation.isPending}
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="block mb-1 font-medium">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="w-full border rounded px-3 py-2 pr-10"
                  {...register("confirmPassword", { required: "Please confirm your password" })}
                  disabled={mutation.isPending}
                  onChange={handleInputChange}
                />
                <button
                  type="button"
                  tabIndex={0}
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  disabled={mutation.isPending}
                >
                  {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
            </div>
            {/* Hidden role field */}
            <input type="hidden" value="patient" {...register("role")}/>
            <button type="submit" className="w-full bg-primary text-white py-2 rounded font-semibold" disabled={mutation.isPending}>
              {mutation.isPending ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
          <div className="mt-4 text-center">
            <span>Already have an account? </span>
            <Link to="/patient-login" className="text-primary font-medium hover:underline">Login</Link>
          </div>
        </div>
      </div>
    </UnauthenticatedRoute>
  );
};

export default PatientSignup; 