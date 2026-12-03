import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    description: 'Returns information about the type of endpoints available.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Filters: z
        .intersection(
          FilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeEndpointTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
