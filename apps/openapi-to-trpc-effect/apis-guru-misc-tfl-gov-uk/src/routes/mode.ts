import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

const t = initTRPC.create()

export const ModeRouter = t.router({
  getModeActiveServiceTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModeModeArrivals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
