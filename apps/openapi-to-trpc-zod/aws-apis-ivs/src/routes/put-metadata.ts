import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const PutMetadataRouter = t.router({
  postPutMetadata: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
          }),
        metadata: z
          .string()
          .min(1)
          .meta({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
