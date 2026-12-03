import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDetachNetworkInterfaceRouter = t.router({
  getActionDetachNetworkInterface: t.procedure
    .input(
      v.object({
        AttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Force: v.optional(v.boolean()),
        Action: v.literal('DetachNetworkInterface'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachNetworkInterface: t.procedure
    .input(
      v.object({ Action: v.literal('DetachNetworkInterface'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
