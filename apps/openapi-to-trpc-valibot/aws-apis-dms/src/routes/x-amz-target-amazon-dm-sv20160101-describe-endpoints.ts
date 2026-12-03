import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEndpointsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
