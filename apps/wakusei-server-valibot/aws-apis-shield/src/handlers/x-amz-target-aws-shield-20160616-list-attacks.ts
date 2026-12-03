import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListAttacksResponseSchema,
  ResourceArnFilterListSchema,
  TimeRangeSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616ListAttacks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.ListAttacks',
    description:
      'Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceArns: v.optional(
        v.intersect([
          ResourceArnFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
            ),
          ),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          TimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
            ),
          ),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([
          TimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAttacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
