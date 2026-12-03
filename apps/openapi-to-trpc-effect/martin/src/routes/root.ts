import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSourceIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceIdsZXY: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_ids: Schema.String,
          z: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          x: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
