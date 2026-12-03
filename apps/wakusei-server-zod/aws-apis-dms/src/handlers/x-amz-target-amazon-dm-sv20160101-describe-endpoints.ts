import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEndpointsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    description: 'Returns information about the endpoints for your account in the current region.',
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
                '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
