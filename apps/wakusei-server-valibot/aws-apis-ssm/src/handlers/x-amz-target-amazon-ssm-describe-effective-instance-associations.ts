import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    description: 'All associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description('The managed node ID for which you want to view all associations.'),
        ),
      ]),
    }),
  )
  .output(DescribeEffectiveInstanceAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
