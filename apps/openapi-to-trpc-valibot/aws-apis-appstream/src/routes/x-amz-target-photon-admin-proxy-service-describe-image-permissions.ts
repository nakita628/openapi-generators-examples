import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AwsAccountIdListSchema,
  DescribeImagePermissionsResultSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
