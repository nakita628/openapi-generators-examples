import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  TableExtractionSettingsModelSchema,
} from '../components'

const t = initTRPC.create()

export const predictorSettingsRouter = t.router({
  getPredictorSettings: t.procedure.output(v.array(PredictorModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPredictorSettingsScope: t.procedure
    .input(v.object({ scope: v.string() }))
    .output(PredictorModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePredictorSettingsScope: t.procedure.input(v.object({ scope: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPredictorSettingsScope: t.procedure
    .input(
      v.object({
        scope: v.string(),
        blacklist: v.optional(v.object({})),
        expected_values: v.optional(v.object({})),
        fallback: v.optional(v.object({})),
        key_value_pairs: v.optional(KeyValyePairSettingsModelSchema),
        table_extraction_settings: v.optional(TableExtractionSettingsModelSchema),
        whitelist: v.optional(v.object({})),
      }),
    )
    .output(PredictorModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
