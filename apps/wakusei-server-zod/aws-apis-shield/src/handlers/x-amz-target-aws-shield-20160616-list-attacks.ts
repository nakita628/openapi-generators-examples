import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArns: z
        .intersection(
          ResourceArnFilterListSchema,
          z
            .any()
            .meta({
              description:
                'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
            }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          TimeRangeSchema,
          z
            .any()
            .meta({
              description:
                'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
            }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(
          TimeRangeSchema,
          z
            .any()
            .meta({
              description:
                'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAttacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
