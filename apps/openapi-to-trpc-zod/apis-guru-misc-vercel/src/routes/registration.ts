import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const registrationRouter = t.router({
  postRegistration: t.procedure
    .input(
      z.object({
        email: z.string().meta({ description: 'The user email.', examples: ['user@mail.com'] }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        securityCode: z
          .string()
          .meta({
            description:
              'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
            examples: ['Practical Saola'],
          }),
        token: z
          .string()
          .meta({
            description: 'The token used to verify the user accepted the login request',
            examples: ['T1dmvPu36nmyYisXAs7IRzcR'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationVerify: t.procedure
    .input(
      z.object({
        email: z.string().meta({ description: 'Email to verify the login.' }).exactOptional(),
        token: z.string().meta({ description: 'The token returned when the login was requested.' }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
        ssoUserId: z
          .string()
          .meta({
            description:
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        email: z
          .string()
          .meta({
            description: 'Email address of the authenticated user.',
            examples: ['amy@example.com'],
          }),
        teamId: z
          .string()
          .meta({
            description:
              'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'The user authentication token that can be used to perform API requests.',
            examples: ['1ioXyz9Ue4xdCYGROet1dlKd'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
