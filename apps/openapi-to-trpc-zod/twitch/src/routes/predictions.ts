import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        broadcaster_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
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
