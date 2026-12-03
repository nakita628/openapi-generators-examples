import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCopySnapshotRouter = t.router({
  getActionCopySnapshot: t.procedure
    .input(
      v.object({
        Description: v.optional(v.string()),
        DestinationOutpostArn: v.optional(v.string()),
        DestinationRegion: v.optional(v.string()),
        Encrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        PresignedUrl: v.optional(v.string()),
        SourceRegion: v.string(),
        SourceSnapshotId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CopySnapshot'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopySnapshot: t.procedure
    .input(v.object({ Action: v.literal('CopySnapshot'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
