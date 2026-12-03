import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChannelNameSchema,
  ComparisonOperatorSchema,
  ListSignalingChannelsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const listSignalingChannelsRouter = t.router({
  postListSignalingChannels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
