import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEndpointsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpoints: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
