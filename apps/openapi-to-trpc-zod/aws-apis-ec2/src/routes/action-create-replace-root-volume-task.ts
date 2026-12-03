import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReplaceRootVolumeTaskRouter = t.router({
  getActionCreateReplaceRootVolumeTask: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        SnapshotId: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ImageId: z.string().exactOptional(),
        DeleteReplacedRootVolume: z.boolean().exactOptional(),
        Action: z.literal('CreateReplaceRootVolumeTask'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplaceRootVolumeTask: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateReplaceRootVolumeTask'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
