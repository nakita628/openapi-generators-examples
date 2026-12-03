import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateServiceSpecificCredentialRouter = t.router({
  getActionUpdateServiceSpecificCredential: t.procedure
    .input(
      v.object({
        UserName: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        ServiceSpecificCredentialId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(20),
          v.maxCodePoints(128),
        ),
        Status: v.picklist(['Active', 'Inactive']),
        Action: v.literal('UpdateServiceSpecificCredential'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateServiceSpecificCredential: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateServiceSpecificCredential'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
