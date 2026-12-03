import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'VolumeIds?': type(VolumeIdsSchema).and(
        type('unknown').describe('The IDs of the volumes whose descriptions you want to retrieve.'),
      ),
      'Filters?': type(VolumeFiltersSchema).and(
        type('unknown').describe(
          'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
        ),
      ),
    }),
  )
  .output(DescribeVolumesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
