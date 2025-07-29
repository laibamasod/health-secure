export interface SignupPatientRequest {
  name: string;
  email: string;
  password: string;
  role: "patient";
}

export interface SignupPatientResponse {
  // Adjust fields based on actual Xano response
  id: number;
  name: string;
  email: string;
  role: string;
  // You may want to add: token, created_at, etc.
}

export async function signupPatient(data: SignupPatientRequest): Promise<SignupPatientResponse> {
  const response = await fetch("https://x8ki-letl-twmt.n7.xano.io/api:P_dU8N5a/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    // Try to parse error message from Xano
    let errorMsg = "Signup failed";
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  return response.json();
}

export interface LoginPatientRequest {
  email: string;
  password: string;
}

export interface LoginPatientResponse {
  // Adjust fields based on actual Xano response
  authToken: string;
  // Optionally: id, email, name, role, etc. if returned
}

export async function loginPatient(data: LoginPatientRequest): Promise<LoginPatientResponse> {
  const response = await fetch("https://x8ki-letl-twmt.n7.xano.io/api:P_dU8N5a/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    let errorMsg = "Login failed";
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  return response.json();
}

export interface CurrentUserResponse {
  id: number;
  created_at: number;
  name: string;
  email: string;
  role: string;
}

export async function getCurrentUser(): Promise<CurrentUserResponse> {
  const authToken = localStorage.getItem("authToken");
  if (!authToken) throw new Error("No authentication token found. Please log in.");
  const response = await fetch("https://x8ki-letl-twmt.n7.xano.io/api:P_dU8N5a/auth/me", {
    headers: {
      "Authorization": `Bearer ${authToken}`,
    },
  });
  if (!response.ok) {
    let errorMsg = "Failed to fetch user";
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }
  return response.json();
}

export interface CheckoutSessionResponse {
  response: {
    result: {
      url: string;
      // Add other properties here as needed
      [key: string]: any;
    };
    // Add other properties here as needed
    [key: string]: any;
  };
  // Add other properties here as needed
  [key: string]: any;
}

export interface CheckoutSessionPayload {
  plan: string;
  price: number; // in cents
}

export const createCheckoutSession = async ({ plan, price }: CheckoutSessionPayload): Promise<CheckoutSessionResponse> => {
  const token = localStorage.getItem("authToken");
  if (!token) {
    // Throw a custom error with a code
    const error = new Error("No authentication token found. Please log in.");
    (error as any).code = "NO_AUTH";
    throw error;
  }

  const response = await fetch("https://x8ki-letl-twmt.n7.xano.io/api:cZE3743t/create-checkout-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ plan, price }),
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create checkout session: ${errorText}`);
  }
  return response.json();
}; 