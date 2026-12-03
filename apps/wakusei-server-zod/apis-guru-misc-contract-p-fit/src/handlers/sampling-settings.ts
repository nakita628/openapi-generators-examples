import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(SamplingModelGetSchema))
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
  .input(z.object({ scope: z.string() }))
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
  .input(z.object({ scope: z.string() }))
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
    z.object({
      scope: z.string(),
      auto_reject_FFR: z.int().exactOptional(),
      auto_submit_FFR: z.int().exactOptional(),
      second_pass_FFR: z.int().exactOptional(),
      second_pass_STP: z.int().exactOptional(),
    }),
  )
  .output(SamplingModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
