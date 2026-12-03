import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const PutMetadataRouter = t.router({
  postPutMetadata: t.procedure
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description(
            'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
          ),
        ),
        metadata: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Metadata to insert into the stream. Maximum: 1 KB per request.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
