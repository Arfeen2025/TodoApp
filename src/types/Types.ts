export type loginForm = {
  email: string;
  password: string;
};
export type loginFormError = {
  email?: string;
  password?: string;
  message?: string;
};
export type signinForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};
export type signinFormError = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  message?: string;
};
export type todoForm = {
  task: string;
  dueDate: string;
};

export type todoFormError = {
  task?: string;
  dueDate?: string;
  message?: string;
};
