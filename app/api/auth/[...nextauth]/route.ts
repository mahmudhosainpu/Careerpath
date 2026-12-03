import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import authenticationOption from "@/lib/authentication"


const handler = NextAuth({
      ...authenticationOption,

    providers: [
        CredentialsProvider({
            name: "credentials",

            credentials: {
                email: {},
                password: {}
            },

            async authorize(credentials) {
                console.log("Credentials received:", credentials);

                return null;
            }
        })
    ],

   

   
});

export { handler as GET, handler as POST };