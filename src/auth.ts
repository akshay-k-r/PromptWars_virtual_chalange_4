import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';

const demoStaffUsername = process.env.DEMO_STAFF_USERNAME?.trim();
const demoStaffPassword = process.env.DEMO_STAFF_PASSWORD?.trim();

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    }),
    Credentials({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (
          demoStaffUsername &&
          demoStaffPassword &&
          credentials?.username === demoStaffUsername &&
          credentials?.password === demoStaffPassword
        ) {
          return {
            id: 'staff-user-id-1',
            name: 'Operations Lead',
            email: 'ops@pitchai.fifa.com',
            role: 'staff'
          };
        }
        return null;
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role || 'staff';
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string }).role = token.role as string;
      }
      return session;
    }
  }
});
