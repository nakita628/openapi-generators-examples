import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(PredictorModelGetSchema))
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
  .input(z.object({ scope: z.string() }))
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
  .input(z.object({ scope: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
