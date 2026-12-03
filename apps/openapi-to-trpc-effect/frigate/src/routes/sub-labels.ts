import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const subLabelsRouter = t.router({
  getSubLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          split_joined: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
