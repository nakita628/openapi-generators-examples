import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSchemasResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeSchemas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    description: '<p>Returns information about the schema for the specified endpoint.</p> <p/>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          ),
        ),
      ]),
    }),
  )
  .output(DescribeSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
