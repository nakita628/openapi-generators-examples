import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeAuthenticationProfilesRouter = t.router({
  getActionDescribeAuthenticationProfiles: t.procedure
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63)
          .exactOptional(),
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAuthenticationProfiles: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
