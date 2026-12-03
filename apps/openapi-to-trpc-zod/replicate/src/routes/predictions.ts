import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SchemasPredictionResponseSchema,
  SchemasVersionPredictionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      z.object({
        created_after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-01-01T00:00:00Z'] })
          .exactOptional(),
        created_before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-02-01T00:00:00Z'] })
          .exactOptional(),
        source: z.literal('web').exactOptional(),
      }),
    )
    .output(
      z.object({
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(SchemasPredictionResponseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(SchemasVersionPredictionRequestSchema)
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictionsPredictionId: t.procedure
    .input(z.object({ prediction_id: z.string() }))
    .output(SchemasPredictionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictionsPredictionIdCancel: t.procedure
    .input(z.object({ prediction_id: z.string() }))
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
