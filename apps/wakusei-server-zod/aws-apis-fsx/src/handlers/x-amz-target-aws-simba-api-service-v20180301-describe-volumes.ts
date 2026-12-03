import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      VolumeIds: z
        .intersection(
          VolumeIdsSchema,
          z
            .any()
            .meta({
              description: 'The IDs of the volumes whose descriptions you want to retrieve.',
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          VolumeFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeVolumesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
