import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Name: type(NameSchema).and(
        type('unknown').describe(
          'The name of the private image for which to describe permissions. The image must be one that you own. ',
        ),
      ),
      'SharedAwsAccountIds?': type(AwsAccountIdListSchema).and(
        type('unknown').describe(
          'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
        ),
      ),
    }),
  )
  .output(DescribeImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
