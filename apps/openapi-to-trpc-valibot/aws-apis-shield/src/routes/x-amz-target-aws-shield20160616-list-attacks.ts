import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListAttacksResponseSchema,
  ResourceArnFilterListSchema,
  TimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListAttacksRouter = t.router({
  postXAmzTargetAWSShield20160616ListAttacks: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ResourceArns: v.intersect([
            ResourceArnFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
              ),
            ),
          ]),
          StartTime: v.intersect([
            TimeRangeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
              ),
            ),
          ]),
          EndTime: v.intersect([
            TimeRangeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAttacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
