import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateIntervalSchema,
  ExpressionSchema,
  GetSavingsPlansUtilizationDetailsResponseSchema,
  SavingsPlansDataTypesSchema,
  SortDefinitionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TimePeriod: z.intersection(
          DateIntervalSchema,
          z
            .any()
            .meta({
              description:
                "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
            }),
        ),
        Filter: z
          .intersection(
            ExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
              }),
          )
          .exactOptional(),
        DataType: z
          .intersection(
            SavingsPlansDataTypesSchema,
            z.any().meta({ description: 'The data type.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortDefinitionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetSavingsPlansUtilizationDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
