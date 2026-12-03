import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const multipleResponsesRouter = t.router({
  getMultipleResponsesObject: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hello: Schema.optionalKey(Schema.String),
          there: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
