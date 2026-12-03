import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(SettingThresholdModelGetSchema))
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
  .input(
    v.object({
      scope: v.string(),
      default: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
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
  .input(v.object({ scope: v.string() }))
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
  .input(v.object({ scope: v.string(), thresholds: v.optional(ThresholdModelSchema) }))
  .output(SettingThresholdModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
