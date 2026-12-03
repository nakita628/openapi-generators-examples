import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    description: 'All associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z.intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description: 'The managed node ID for which you want to view all associations.',
          }),
      ),
    }),
  )
  .output(DescribeEffectiveInstanceAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
