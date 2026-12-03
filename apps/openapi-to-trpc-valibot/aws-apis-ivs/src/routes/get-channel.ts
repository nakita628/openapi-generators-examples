import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const GetChannelRouter = t.router({
  postGetChannel: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel for which the configuration is to be retrieved.'),
        ),
      }),
    )
    .output(GetChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
