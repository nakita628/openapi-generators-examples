import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVolumeRouter = t.router({
  getActionCreateVolume: t.procedure
    .input(
      v.object({
        AvailabilityZone: v.string(),
        Encrypted: v.optional(v.boolean()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        KmsKeyId: v.optional(v.string()),
        OutpostArn: v.optional(v.string()),
        Size: v.optional(v.pipe(v.number(), v.integer())),
        SnapshotId: v.optional(v.string()),
        VolumeType: v.optional(v.picklist(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3'])),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        MultiAttachEnabled: v.optional(v.boolean()),
        Throughput: v.optional(v.pipe(v.number(), v.integer())),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVolume: t.procedure
    .input(v.object({ Action: v.literal('CreateVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
