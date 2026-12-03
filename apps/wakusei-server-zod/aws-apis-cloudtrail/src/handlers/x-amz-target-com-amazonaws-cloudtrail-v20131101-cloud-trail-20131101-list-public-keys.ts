import { os } from '@orpc/server'
import * as z from 'zod'
import { DateSchema, ListPublicKeysResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
    description:
      '<p>Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key.</p> <note> <p>CloudTrail uses different private and public key pairs per region. Each digest file is signed with a private key unique to its region. When you validate a digest file from a specific region, you must look in the same region for its corresponding public key.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      StartTime: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description:
                'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
            }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description:
                'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPublicKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
