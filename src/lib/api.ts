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
  if (!authToken) throw new Error("No auth token found");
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

export interface CreateCheckoutSessionRequest {
  planId: string;
}

export interface CreateCheckoutSessionResponse {
  url: string;
}

export async function createCheckoutSession(data: CreateCheckoutSessionRequest): Promise<CreateCheckoutSessionResponse> {
  const authToken = localStorage.getItem("authToken");
  const response = await fetch("https://x8ki-letl-twmt.n7.xano.io/api:P_dU8N5a/create-checkout-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { "Authorization": `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let errorMsg = "Failed to create checkout session";
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }
  return response.json();
} 