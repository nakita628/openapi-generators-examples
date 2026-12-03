import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  FilterListSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    description:
      'Provides descriptions of the schemas discovered by your Fleet Advisor collectors.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeFleetAdvisorSchemaObjectSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
