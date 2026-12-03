import { os } from '@orpc/server'
import * as z from 'zod'
import { ListComplianceStatusResponseSchema, PolicyIdSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListComplianceStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
    description:
      'Returns an array of <code>PolicyComplianceStatus</code> objects. Use <code>PolicyComplianceStatus</code> to get a summary of which member accounts are protected by the specified policy. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PolicyId: z.intersection(
        PolicyIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Firewall Manager policy that you want the details for.',
          }),
      ),
    }),
  )
  .output(ListComplianceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
