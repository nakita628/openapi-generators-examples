import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointTypesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
