import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteSignalingChannelRouter = t.router({
  postDeleteSignalingChannel: t.procedure
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
          ),
        ),
        CurrentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
            ),
          ),
        ),
      }),
    )
    .output(DeleteSignalingChannelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
