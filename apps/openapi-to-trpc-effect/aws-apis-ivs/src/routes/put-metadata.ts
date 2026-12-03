import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const PutMetadataRouter = t.router({
  postPutMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
          }),
          metadata: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'Metadata to insert into the stream. Maximum: 1 KB per request.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
