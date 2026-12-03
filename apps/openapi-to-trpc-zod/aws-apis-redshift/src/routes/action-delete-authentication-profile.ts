import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteAuthenticationProfileRouter = t.router({
  getActionDeleteAuthenticationProfile: t.procedure
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        Action: z.literal('DeleteAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAuthenticationProfile: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
