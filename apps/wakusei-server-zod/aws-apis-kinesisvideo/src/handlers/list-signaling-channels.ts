import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ChannelNameCondition: z
        .object({
          ComparisonOperator: z
            .intersection(
              ComparisonOperatorSchema,
              z
                .any()
                .meta({
                  description:
                    'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                }),
            )
            .exactOptional(),
          ComparisonValue: z
            .intersection(ChannelNameSchema, z.any().meta({ description: 'A value to compare.' }))
            .exactOptional(),
        })
        .meta({
          description:
            'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(ListSignalingChannelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
