import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(SamplingModelGetSchema))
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
  .input(v.object({ scope: v.string() }))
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
  .input(v.object({ scope: v.string() }))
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
    v.object({
      scope: v.string(),
      auto_reject_FFR: v.optional(v.pipe(v.number(), v.integer())),
      auto_submit_FFR: v.optional(v.pipe(v.number(), v.integer())),
      second_pass_FFR: v.optional(v.pipe(v.number(), v.integer())),
      second_pass_STP: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(SamplingModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
