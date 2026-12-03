import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReplaceRootVolumeTaskRouter = t.router({
  getActionCreateReplaceRootVolumeTask: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        SnapshotId: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ImageId: v.optional(v.string()),
        DeleteReplacedRootVolume: v.optional(v.boolean()),
        Action: v.literal('CreateReplaceRootVolumeTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplaceRootVolumeTask: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateReplaceRootVolumeTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
