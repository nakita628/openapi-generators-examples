import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CorrectionSchema } from '../components'

const t = initTRPC.create()

export const correctionSearchRouter = t.router({
  getCorrectionSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CorrectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
