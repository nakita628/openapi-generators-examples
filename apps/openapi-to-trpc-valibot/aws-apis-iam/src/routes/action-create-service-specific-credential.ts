import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateServiceSpecificCredentialRouter = t.router({
  getActionCreateServiceSpecificCredential: t.procedure
    .input(
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ServiceName: v.string(),
        Action: v.literal('CreateServiceSpecificCredential'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateServiceSpecificCredential: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateServiceSpecificCredential'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
