import { os } from '@orpc/server'
import { DescribeSchemaRequestSchema, DescribeSchemaResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeSchema',
    description:
      'Describes a schema. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
    successDescription: 'Success',
  })
  .input(DescribeSchemaRequestSchema)
  .output(DescribeSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
