import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyAuthenticationProfileRouter = t.router({
  getActionModifyAuthenticationProfile: t.procedure
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        AuthenticationProfileContent: z.string().max(2147483647),
        Action: z.literal('ModifyAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAuthenticationProfile: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
