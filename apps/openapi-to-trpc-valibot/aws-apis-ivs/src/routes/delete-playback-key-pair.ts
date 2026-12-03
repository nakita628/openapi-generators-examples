import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletePlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const DeletePlaybackKeyPairRouter = t.router({
  postDeletePlaybackKeyPair: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the key pair to be deleted.'),
        ),
      }),
    )
    .output(DeletePlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
