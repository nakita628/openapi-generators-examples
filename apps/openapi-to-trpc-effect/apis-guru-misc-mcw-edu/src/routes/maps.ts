import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mapsRouter = t.router({
  getMapsChrChromosomeMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chromosome: Schema.String, mapKey: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsChrMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mapKey: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ speciesTypeKey: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
