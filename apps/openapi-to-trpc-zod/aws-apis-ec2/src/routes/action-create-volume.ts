import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVolumeRouter = t.router({
  getActionCreateVolume: t.procedure
    .input(
      z.object({
        AvailabilityZone: z.string(),
        Encrypted: z.boolean().exactOptional(),
        Iops: z.int().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        OutpostArn: z.string().exactOptional(),
        Size: z.int().exactOptional(),
        SnapshotId: z.string().exactOptional(),
        VolumeType: z.enum(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3']).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        MultiAttachEnabled: z.boolean().exactOptional(),
        Throughput: z.int().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVolume: t.procedure
    .input(z.object({ Action: z.literal('CreateVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
