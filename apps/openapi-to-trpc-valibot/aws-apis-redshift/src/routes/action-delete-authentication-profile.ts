import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteAuthenticationProfileRouter = t.router({
  getActionDeleteAuthenticationProfile: t.procedure
    .input(
      v.object({
        AuthenticationProfileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\-]+$/),
          v.maxCodePoints(63),
        ),
        Action: v.literal('DeleteAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAuthenticationProfile: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
