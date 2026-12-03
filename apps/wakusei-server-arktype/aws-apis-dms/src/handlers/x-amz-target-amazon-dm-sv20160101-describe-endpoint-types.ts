import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    description: 'Returns information about the type of endpoints available.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
        ),
      ),
    }),
  )
  .output(DescribeEndpointTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
