import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointTypesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes: t.procedure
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
                '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEndpointTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
