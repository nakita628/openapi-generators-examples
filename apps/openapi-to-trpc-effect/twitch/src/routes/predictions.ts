import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
  GetPredictionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPredictionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePredictionBodySchema))
    .output(Schema.toStandardSchemaV1(CreatePredictionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPredictions: t.procedure
    .input(Schema.toStandardSchemaV1(EndPredictionBodySchema))
    .output(Schema.toStandardSchemaV1(EndPredictionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
