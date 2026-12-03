import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reactionsGetRouter = t.router({
  getReactionsGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          channel: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          file_comment: Schema.optionalKey(Schema.String),
          full: Schema.optionalKey(Schema.Boolean),
          timestamp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description: 'Schema for successful response from reactions.get method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
