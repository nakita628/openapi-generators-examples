import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetAdvisorCollectorsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectors: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorCollectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
