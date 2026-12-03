import { os } from '@orpc/server'
import * as z from 'zod'
import { SettingThresholdModelGetSchema, ThresholdModelSchema } from '../components'

export const getThresholdSettings = os
  .route({
    method: 'GET',
    path: '/threshold_settings',
    tags: ['threshold_settings'],
    summary: 'Get all thresholds settings',
    description: '**Permission required:** read_thresholds_settings / review',
    successDescription: 'Success',
  })
  .output(z.array(SettingThresholdModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThresholdSettingsScope = os
  .route({
    method: 'GET',
    path: '/threshold_settings/{scope}',
    tags: ['threshold_settings'],
    summary: 'Get the scoped thresholds settings',
    description: '**Permission required:** read_thresholds_settings / review',
    successDescription: 'Success',
  })
  .input(z.object({ scope: z.string(), default: z.stringbool().default(false).exactOptional() }))
  .output(SettingThresholdModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThresholdSettingsScope = os
  .route({
    method: 'DELETE',
    path: '/threshold_settings/{scope}',
    tags: ['threshold_settings'],
    summary: 'Delete the thresholds settings',
    description: '**Permission required:** edit_thresholds_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ scope: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchThresholdSettingsScope = os
  .route({
    method: 'PATCH',
    path: '/threshold_settings/{scope}',
    tags: ['threshold_settings'],
    summary: 'Update the scoped thresholds settings',
    description: '**Permission required:** edit_thresholds_settings',
    successDescription: 'Success',
  })
  .input(z.object({ scope: z.string(), thresholds: ThresholdModelSchema.exactOptional() }))
  .output(SettingThresholdModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
