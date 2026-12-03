import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AwsAccountIdListSchema,
  DescribeImagePermissionsResultSchema,
  NameSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    description:
      'Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z.intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the private image for which to describe permissions. The image must be one that you own. ',
          }),
      ),
      SharedAwsAccountIds: z
        .intersection(
          AwsAccountIdListSchema,
          z
            .any()
            .meta({
              description:
                'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
