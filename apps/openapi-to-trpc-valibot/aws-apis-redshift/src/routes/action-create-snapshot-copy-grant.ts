import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotCopyGrantRouter = t.router({
  getActionCreateSnapshotCopyGrant: t.procedure
    .input(
      v.object({
        SnapshotCopyGrantName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateSnapshotCopyGrant'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotCopyGrant: t.procedure
    .input(
      v.object({ Action: v.literal('CreateSnapshotCopyGrant'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
