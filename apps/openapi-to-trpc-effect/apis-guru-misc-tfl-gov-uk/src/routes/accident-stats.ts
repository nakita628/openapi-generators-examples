import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

const t = initTRPC.create()

export const AccidentStatsRouter = t.router({
  getAccidentStatsYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
