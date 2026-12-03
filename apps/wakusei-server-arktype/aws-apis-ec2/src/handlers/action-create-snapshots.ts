import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Description?': type('string'),
      InstanceSpecification: type({
        InstanceId: type(InstanceIdWithVolumeResolverSchema).and(
          type('unknown').describe('The instance to specify which volumes should be snapshotted.'),
        ),
        'ExcludeBootVolume?': type(BooleanSchema).and(
          type('unknown').describe('Excludes the root volume from being snapshotted.'),
        ),
        'ExcludeDataVolumeIds?': type(VolumeIdStringListSchema).and(
          type('unknown').describe(
            '<p>The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set. If you specify the ID of the root volume, the request fails. To exclude the root volume, use <b>ExcludeBootVolume</b>.</p> <p>You can specify up to 40 volume IDs per request.</p>',
          ),
        ),
      }).describe('The instance details to specify which volumes should be snapshotted.'),
      'OutpostArn?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CopyTagsFromSource?': type("'volume'"),
      Action: type("'CreateSnapshots'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateSnapshots'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
