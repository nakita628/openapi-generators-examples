import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateAuthenticationProfileRouter = t.router({
  getActionCreateAuthenticationProfile: t.procedure
    .input(
      v.object({
        AuthenticationProfileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\-]+$/),
          v.maxCodePoints(63),
        ),
        AuthenticationProfileContent: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('CreateAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAuthenticationProfile: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
