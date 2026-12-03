import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCopySnapshotRouter = t.router({
  getActionCopySnapshot: t.procedure
    .input(
      z.object({
        Description: z.string().exactOptional(),
        DestinationOutpostArn: z.string().exactOptional(),
        DestinationRegion: z.string().exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PresignedUrl: z.string().exactOptional(),
        SourceRegion: z.string(),
        SourceSnapshotId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CopySnapshot'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopySnapshot: t.procedure
    .input(z.object({ Action: z.literal('CopySnapshot'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
