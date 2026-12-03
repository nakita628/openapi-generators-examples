import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetPlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const GetPlaybackKeyPairRouter = t.router({
  postGetPlaybackKeyPair: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the key pair to be returned.'),
        ),
      }),
    )
    .output(GetPlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
