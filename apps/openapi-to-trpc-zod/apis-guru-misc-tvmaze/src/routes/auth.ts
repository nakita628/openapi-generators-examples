import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthPoll: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(
      z.object({
        apikey: z.string().meta({ description: "The user's API key" }).exactOptional(),
        username: z.string().meta({ description: "The user's username" }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthStart: t.procedure
    .input(
      z.object({
        email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        email_confirmation: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to email the user a confirmation link' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        confirm_url: z
          .string()
          .meta({ description: 'URL where the user can confirm the authentication request' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token to use in the `poll` endpoint' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthValidate: t.procedure
    .output(
      z.object({
        premium: z
          .int()
          .meta({
            description:
              "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
