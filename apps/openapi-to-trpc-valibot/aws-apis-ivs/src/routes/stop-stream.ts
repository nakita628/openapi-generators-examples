import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StopStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const StopStreamRouter = t.router({
  postStopStream: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel for which the stream is to be stopped.'),
        ),
      }),
    )
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
