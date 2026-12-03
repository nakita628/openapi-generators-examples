import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateIntervalSchema,
  ExpressionSchema,
  GetSavingsPlansUtilizationDetailsResponseSchema,
  SavingsPlansDataTypesSchema,
  SortDefinitionSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    description:
      "<p>Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to <code>GetSavingsPlanUtilization</code>, but you have the option to make multiple calls to <code>GetSavingsPlanUtilizationDetails</code> by providing individual dates. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p> <code>GetSavingsPlanUtilizationDetails</code> internally groups data by <code>SavingsPlansArn</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TimePeriod: v.intersect([
        DateIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
          ),
        ),
      ]),
      Filter: v.optional(
        v.intersect([
          ExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
            ),
          ),
        ]),
      ),
      DataType: v.optional(
        v.intersect([
          SavingsPlansDataTypesSchema,
          v.pipe(v.any(), v.description('The data type.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetSavingsPlansUtilizationDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
