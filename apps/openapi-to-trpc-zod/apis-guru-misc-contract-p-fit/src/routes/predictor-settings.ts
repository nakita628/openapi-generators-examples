import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  TableExtractionSettingsModelSchema,
} from '../components'

const t = initTRPC.create()

export const predictorSettingsRouter = t.router({
  getPredictorSettings: t.procedure.output(z.array(PredictorModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPredictorSettingsScope: t.procedure
    .input(z.object({ scope: z.string() }))
    .output(PredictorModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePredictorSettingsScope: t.procedure.input(z.object({ scope: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPredictorSettingsScope: t.procedure
    .input(
      z.object({
        scope: z.string(),
        blacklist: z.object({}).exactOptional(),
        expected_values: z.object({}).exactOptional(),
        fallback: z.object({}).exactOptional(),
        key_value_pairs: KeyValyePairSettingsModelSchema.exactOptional(),
        table_extraction_settings: TableExtractionSettingsModelSchema.exactOptional(),
        whitelist: z.object({}).exactOptional(),
      }),
    )
    .output(PredictorModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
