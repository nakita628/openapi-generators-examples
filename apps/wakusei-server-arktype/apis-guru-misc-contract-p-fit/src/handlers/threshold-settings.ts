import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(SettingThresholdModelGetSchema).array())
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
    type({
      scope: type('string'),
      'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ scope: type('string') }))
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
  .input(type({ scope: type('string'), 'thresholds?': ThresholdModelSchema }))
  .output(SettingThresholdModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
