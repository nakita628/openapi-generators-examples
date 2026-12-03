import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ChannelNameSchema,
  ComparisonOperatorSchema,
  ListSignalingChannelsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const listSignalingChannelsRouter = t.router({
  postListSignalingChannels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ChannelNameCondition: v.pipe(
            v.partial(
              v.object({
                ComparisonOperator: v.intersect([
                  ComparisonOperatorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                    ),
                  ),
                ]),
                ComparisonValue: v.intersect([
                  ChannelNameSchema,
                  v.pipe(v.any(), v.description('A value to compare.')),
                ]),
              }),
            ),
            v.description(
              'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
            ),
          ),
        }),
      ),
    )
    .output(ListSignalingChannelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
