import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const categorizedObjectNamesRouter = t.router({
  getCategorizedObjectNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
