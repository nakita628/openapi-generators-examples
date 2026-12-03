import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeActivationsFilterListSchema, DescribeActivationsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeActivations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeActivations',
    description:
      'Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          DescribeActivationsFilterListSchema,
          v.pipe(v.any(), v.description('A filter to view information about your activations.')),
        ]),
      ),
    }),
  )
  .output(DescribeActivationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
