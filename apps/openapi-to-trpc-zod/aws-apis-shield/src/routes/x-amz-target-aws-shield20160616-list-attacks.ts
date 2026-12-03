import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListAttacksResponseSchema,
  ResourceArnFilterListSchema,
  TimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListAttacksRouter = t.router({
  postXAmzTargetAWSShield20160616ListAttacks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
