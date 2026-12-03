import { os } from '@orpc/server'
import { type } from 'arktype'
import { SamplingModelGetSchema } from '../components'

export const getSamplingSettings = os
  .route({
    method: 'GET',
    path: '/sampling_settings',
    tags: ['sampling_settings'],
    summary: 'Get all sampling settings',
    description: '**Permission required:** edit_sampling_settings / review',
    successDescription: 'Success',
  })
  .output(type(SamplingModelGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSamplingSettingsScope = os
  .route({
    method: 'GET',
    path: '/sampling_settings/{scope}',
    tags: ['sampling_settings'],
    summary: 'Get scoped sampling settings',
    description: '**Permission required:** edit_sampling_settings / review',
    successDescription: 'Success',
  })
  .input(type({ scope: type('string') }))
  .output(SamplingModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSamplingSettingsScope = os
  .route({
    method: 'DELETE',
    path: '/sampling_settings/{scope}',
    tags: ['sampling_settings'],
    summary: 'Delete scoped sampling settings',
    description: '**Permission required:** edit_sampling_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ scope: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSamplingSettingsScope = os
  .route({
    method: 'PATCH',
    path: '/sampling_settings/{scope}',
    tags: ['sampling_settings'],
    summary: 'Update scoped sampling settings',
    description: '**Permission required:** edit_sampling_settings',
    successDescription: 'Success',
  })
  .input(
    type({
      scope: type('string'),
      'auto_reject_FFR?': type('number.integer'),
      'auto_submit_FFR?': type('number.integer'),
      'second_pass_FFR?': type('number.integer'),
      'second_pass_STP?': type('number.integer'),
    }),
  )
  .output(SamplingModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
