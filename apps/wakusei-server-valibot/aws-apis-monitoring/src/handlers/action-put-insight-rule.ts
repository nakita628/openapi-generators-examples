import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      RuleName: v.pipe(
        v.string(),
        v.regex(/[\x20-\x7E]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      RuleState: v.optional(
        v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(32)),
      ),
      RuleDefinition: v.pipe(
        v.string(),
        v.regex(/[\x00-\x7F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(8192),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
        ),
      ),
      Action: v.literal('PutInsightRule'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('PutInsightRule'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
