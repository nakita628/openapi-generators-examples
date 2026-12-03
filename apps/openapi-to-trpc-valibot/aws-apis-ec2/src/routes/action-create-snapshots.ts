import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Description: v.optional(v.string()),
        InstanceSpecification: v.pipe(
          v.object({
            InstanceId: v.intersect([
              InstanceIdWithVolumeResolverSchema,
              v.pipe(
                v.any(),
                v.description('The instance to specify which volumes should be snapshotted.'),
              ),
            ]),
            ExcludeBootVolume: v.optional(
              v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Excludes the root volume from being snapshotted.')),
              ]),
            ),
            ExcludeDataVolumeIds: v.optional(
              v.intersect([
                VolumeIdStringListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set. If you specify the ID of the root volume, the request fails. To exclude the root volume, use <b>ExcludeBootVolume</b>.</p> <p>You can specify up to 40 volume IDs per request.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description('The instance details to specify which volumes should be snapshotted.'),
        ),
        OutpostArn: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        CopyTagsFromSource: v.optional(v.literal('volume')),
        Action: v.literal('CreateSnapshots'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshots: t.procedure
    .input(v.object({ Action: v.literal('CreateSnapshots'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
