import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(PredictorModelGetSchema).array())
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
  .input(type({ scope: type('string') }))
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
  .input(type({ scope: type('string') }))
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
    type({
      scope: type('string'),
      'blacklist?': type({}),
      'expected_values?': type({}),
      'fallback?': type({}),
      'key_value_pairs?': KeyValyePairSettingsModelSchema,
      'table_extraction_settings?': TableExtractionSettingsModelSchema,
      'whitelist?': type({}),
    }),
  )
  .output(PredictorModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
