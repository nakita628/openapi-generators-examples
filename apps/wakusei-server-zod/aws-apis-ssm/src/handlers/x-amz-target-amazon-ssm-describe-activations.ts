import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          DescribeActivationsFilterListSchema,
          z.any().meta({ description: 'A filter to view information about your activations.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeActivationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
