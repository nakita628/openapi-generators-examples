import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetPlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const GetPlaybackKeyPairRouter = t.router({
  postGetPlaybackKeyPair: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN of the key pair to be returned.' }),
      }),
    )
    .output(GetPlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
