import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  TableExtractionSettingsModelSchema,
} from '../components'

export const getPredictorSettings = os
  .route({
    method: 'GET',
    path: '/predictor_settings',
    tags: ['predictor_settings'],
    summary: 'Get all predictor settings',
    description: '**Permission required:** edit_predictor_settings',
    successDescription: 'Success',
  })
  .output(v.array(PredictorModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPredictorSettingsScope = os
  .route({
    method: 'GET',
    path: '/predictor_settings/{scope}',
    tags: ['predictor_settings'],
    summary: 'Get scoped predictor settings',
    description: '**Permission required:** edit_predictor_settings',
    successDescription: 'Success',
  })
  .input(v.object({ scope: v.string() }))
  .output(PredictorModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePredictorSettingsScope = os
  .route({
    method: 'DELETE',
    path: '/predictor_settings/{scope}',
    tags: ['predictor_settings'],
    summary: 'Delete scoped predictor settings',
    description: '**Permission required:** edit_predictor_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ scope: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPredictorSettingsScope = os
  .route({
    method: 'PATCH',
    path: '/predictor_settings/{scope}',
    tags: ['predictor_settings'],
    summary: 'Update scoped predictor settings',
    description: '**Permission required:** edit_predictor_settings',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
