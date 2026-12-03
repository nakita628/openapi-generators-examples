import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AwsAccountIdListSchema,
  DescribeImagePermissionsResultSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
