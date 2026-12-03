import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the private image for which to describe permissions. The image must be one that you own. ',
          ),
        ),
      ]),
      SharedAwsAccountIds: v.optional(
        v.intersect([
          AwsAccountIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
