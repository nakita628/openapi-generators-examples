import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const constantsRouter = t.router({
  getConstantsResource: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Union([
            Schema.Record(Schema.String, Schema.Unknown),
            Schema.Array(
              Schema.Union([
                Schema.Record(Schema.String, Schema.Unknown),
                Schema.Number.check(Schema.isInt()),
              ]),
            ),
          ]),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
