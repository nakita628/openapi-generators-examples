import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeVolumesResponseSchema, VolumeFiltersSchema, VolumeIdsSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeVolumes',
    description:
      'Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      VolumeIds: v.optional(
        v.intersect([
          VolumeIdsSchema,
          v.pipe(
            v.any(),
            v.description('The IDs of the volumes whose descriptions you want to retrieve.'),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          VolumeFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeVolumesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
