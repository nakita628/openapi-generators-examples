import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  InstanceIdWithVolumeResolverSchema,
  TagSpecificationSchema,
  VolumeIdStringListSchema,
} from '../components'

export const getActionCreateSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSnapshots',
    description:
      '<p>Creates crash-consistent snapshots of multiple EBS volumes and stores the data in S3. Volumes are chosen by specifying an instance. Any attached volumes will produce one snapshot each that is crash-consistent across the instance.</p> <p>You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set.</p> <p>You can create multi-volume snapshots of instances in a Region and instances on an Outpost. If you create snapshots from an instance in a Region, the snapshots must be stored in the same Region as the instance. If you create snapshots from an instance on an Outpost, the snapshots can be stored on the same Outpost as the instance, or in the Region for that Outpost.</p>',
    successDescription: 'Success',
  })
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
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      CopyTagsFromSource: z.literal('volume').exactOptional(),
      Action: z.literal('CreateSnapshots'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSnapshots',
    description:
      '<p>Creates crash-consistent snapshots of multiple EBS volumes and stores the data in S3. Volumes are chosen by specifying an instance. Any attached volumes will produce one snapshot each that is crash-consistent across the instance.</p> <p>You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set.</p> <p>You can create multi-volume snapshots of instances in a Region and instances on an Outpost. If you create snapshots from an instance in a Region, the snapshots must be stored in the same Region as the instance. If you create snapshots from an instance on an Outpost, the snapshots can be stored on the same Outpost as the instance, or in the Region for that Outpost.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateSnapshots'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
