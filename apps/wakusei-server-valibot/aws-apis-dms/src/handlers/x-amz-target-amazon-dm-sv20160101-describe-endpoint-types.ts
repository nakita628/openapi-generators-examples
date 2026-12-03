import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    description: 'Returns information about the type of endpoints available.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeEndpointTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
