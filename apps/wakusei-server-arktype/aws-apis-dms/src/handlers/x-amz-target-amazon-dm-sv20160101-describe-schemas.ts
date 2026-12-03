import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSchemasResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeSchemas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    description: '<p>Returns information about the schema for the specified endpoint.</p> <p/>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      EndpointArn: type(StringSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    }),
  )
  .output(DescribeSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
