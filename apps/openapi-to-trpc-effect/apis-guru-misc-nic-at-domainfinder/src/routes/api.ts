import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Suggest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ '': Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          jsonSchemaExamples: [['mynewdomain.at', 'newdomain.at']],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
