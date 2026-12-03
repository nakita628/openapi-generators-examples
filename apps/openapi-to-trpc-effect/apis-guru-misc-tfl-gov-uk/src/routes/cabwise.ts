import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const CabwiseRouter = t.router({
  getCabwiseSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lat: Schema.Number,
          lon: Schema.Number,
          optype: Schema.optionalKey(Schema.String),
          wc: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(Schema.Number),
          name: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          legacyFormat: Schema.optionalKey(Schema.Boolean),
          forceXml: Schema.optionalKey(Schema.Boolean),
          twentyFourSevenOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
