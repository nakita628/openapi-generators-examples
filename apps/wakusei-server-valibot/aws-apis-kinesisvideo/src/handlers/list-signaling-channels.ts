import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChannelNameSchema,
  ComparisonOperatorSchema,
  ListSignalingChannelsOutputSchema,
} from '../components'

export const postListSignalingChannels = os
  .route({
    method: 'POST',
    path: '/listSignalingChannels',
    description:
      'Returns an array of <code>ChannelInfo</code> objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a <code>ChannelNameCondition</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ChannelNameCondition: v.optional(
        v.pipe(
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
      ),
    }),
  )
  .output(ListSignalingChannelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
