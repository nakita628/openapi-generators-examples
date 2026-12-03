import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  InstanceIdWithVolumeResolverSchema,
  TagSpecificationSchema,
  VolumeIdStringListSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotsRouter = t.router({
  getActionCreateSnapshots: t.procedure
    .input(
      z.object({
        Description: z.string().exactOptional(),
        InstanceSpecification: z
          .object({
            InstanceId: z.intersection(
              InstanceIdWithVolumeResolverSchema,
              z
                .any()
                .meta({
                  description: 'The instance to specify which volumes should be snapshotted.',
                }),
            ),
            ExcludeBootVolume: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Excludes the root volume from being snapshotted.' }),
              )
              .exactOptional(),
            ExcludeDataVolumeIds: z
              .intersection(
                VolumeIdStringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set. If you specify the ID of the root volume, the request fails. To exclude the root volume, use <b>ExcludeBootVolume</b>.</p> <p>You can specify up to 40 volume IDs per request.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The instance details to specify which volumes should be snapshotted.',
          }),
        OutpostArn: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        CopyTagsFromSource: z.literal('volume').exactOptional(),
        Action: z.literal('CreateSnapshots'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshots: t.procedure
    .input(z.object({ Action: z.literal('CreateSnapshots'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
