import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeEndpointsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    description: 'Returns information about the endpoints for your account in the current region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
        ),
      ),
    }),
  )
  .output(DescribeEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
