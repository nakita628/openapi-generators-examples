import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const phenotypeRouter = t.router({
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          refRgdId: Schema.Number.check(Schema.isInt32()),
          termString: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhenotypePhenominerChartSpeciesTypeKeyTermString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          termString: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
