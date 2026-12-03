import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(v.array(v.string())),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetPredictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(CreatePredictionBodySchema)
    .output(CreatePredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPredictions: t.procedure
    .input(EndPredictionBodySchema)
    .output(EndPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
