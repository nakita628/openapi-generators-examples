import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const fontRouter = t.router({
  getFontFontstackStartEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fontstack: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          end: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
