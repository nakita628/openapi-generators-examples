import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  PostPredictionsSchema,
  PredictionSchema,
  PredictionsSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(PredictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(PostPredictionsSchema)
    .output(PredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPredictions: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
