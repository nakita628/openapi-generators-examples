import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary: t.procedure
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
                  '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorSchemaObjectSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
