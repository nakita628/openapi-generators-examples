import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStartActivityStreamRouter = t.router({
  getActionStartActivityStream: t.procedure
    .input(
      v.object({
        ResourceArn: v.string(),
        Mode: v.picklist(['sync', 'async']),
        KmsKeyId: v.string(),
        ApplyImmediately: v.optional(v.boolean()),
        EngineNativeAuditFieldsIncluded: v.optional(v.boolean()),
        Action: v.literal('StartActivityStream'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartActivityStream: t.procedure
    .input(v.object({ Action: v.literal('StartActivityStream'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
