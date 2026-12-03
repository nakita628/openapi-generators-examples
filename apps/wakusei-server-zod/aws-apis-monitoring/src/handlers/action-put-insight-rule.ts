import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionPutInsightRule = os
  .route({
    method: 'GET',
    path: '/#Action=PutInsightRule',
    description:
      '<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleName: z
        .string()
        .regex(/[\x20-\x7E]+/)
        .min(1)
        .max(128),
      RuleState: z
        .string()
        .regex(/[\x20-\x7E]+/)
        .min(1)
        .max(32)
        .exactOptional(),
      RuleDefinition: z
        .string()
        .regex(/[\x00-\x7F]+/)
        .min(1)
        .max(8192),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema),
        )
        .exactOptional(),
      Action: z.literal('PutInsightRule'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutInsightRule = os
  .route({
    method: 'POST',
    path: '/#Action=PutInsightRule',
    description:
      '<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PutInsightRule'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
