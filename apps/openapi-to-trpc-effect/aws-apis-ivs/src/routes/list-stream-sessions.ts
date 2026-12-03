import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStreamSessionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListStreamSessionsRouter = t.router({
  postListStreamSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          channelArn: Schema.String.check(
            Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Channel ARN used to filter the list.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStreamSessionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
