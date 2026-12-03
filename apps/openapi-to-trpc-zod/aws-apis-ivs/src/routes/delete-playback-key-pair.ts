import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletePlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const DeletePlaybackKeyPairRouter = t.router({
  postDeletePlaybackKeyPair: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN of the key pair to be deleted.' }),
      }),
    )
    .output(DeletePlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
