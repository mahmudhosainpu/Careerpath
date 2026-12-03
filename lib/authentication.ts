
const authenticationOption = {
    session: {
      strategy: "jwt" as const,
      maxAge: 30 * 24 * 60 * 60,
    },
  
    pages: {
      signIn: "/login",
      error: "/login",
    },
  };
  
  export default authenticationOption;
  