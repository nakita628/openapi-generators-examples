import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const GetStreamRouter = t.router({
  postGetStream: t.procedure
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
          ).annotate({ description: 'Channel ARN for stream to be accessed.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
