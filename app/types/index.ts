// Interface for the authenticated user session
export interface User {
  email: string;
  name?: string;
  // Add other user fields (role, avatar, etc.) here if needed
}

// Interface for the Login Form state
export interface LoginFormData {
  email: string;
  password: string;
}

// Helper type for form validation errors (keys are same as form data, but values are error messages)
export type LoginFormErrors = Partial<LoginFormData>;

// Interface for data fetched from JSONPlaceholder API
export interface FetchedUser {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
    catchPhrase?: string;
    bs?: string;
  };
  // Optional: Add other API fields like 'address' or 'phone' if you plan to use them
}
