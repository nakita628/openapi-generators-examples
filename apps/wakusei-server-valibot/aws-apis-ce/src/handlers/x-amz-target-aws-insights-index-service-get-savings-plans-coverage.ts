import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateIntervalSchema,
  ExpressionSchema,
  GetSavingsPlansCoverageResponseSchema,
  GranularitySchema,
  GroupDefinitionsSchema,
  MetricNamesSchema,
  SortDefinitionSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
    description:
      '<p>Retrieves the Savings Plans covered for your account. This enables you to see how much of your cost is covered by a Savings Plan. An organization’s management account can see the coverage of the associated member accounts. This supports dimensions, Cost Categories, and nested expressions. For any time period, you can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p>To determine valid values for a dimension, use the <code>GetDimensionValues</code> operation.</p>',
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
      GroupBy: v.optional(
        v.intersect([
          GroupDefinitionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
            ),
          ),
        ]),
      ),
      Granularity: v.optional(
        v.intersect([
          GranularitySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
            ),
          ),
        ]),
      ),
      Filter: v.optional(
        v.intersect([
          ExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
            ),
          ),
        ]),
      ),
      Metrics: v.optional(
        v.intersect([
          MetricNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetSavingsPlansCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
