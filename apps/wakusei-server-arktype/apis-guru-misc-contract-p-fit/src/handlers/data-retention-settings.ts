import { os } from '@orpc/server'
import { type } from 'arktype'
import { DataRetentionAtomModelSchema, DataRetentionModelSchema } from '../components'

export const getDataRetentionSettings = os
  .route({
    method: 'GET',
    path: '/data_retention_settings',
    tags: ['data_retention_settings'],
    summary: 'Get all data retention settings',
    description: '**Permission required:** read_data_retention_settings',
    successDescription: 'Success',
  })
  .output(type(DataRetentionModelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataRetentionSettingsLevelId = os
  .route({
    method: 'GET',
    path: '/data_retention_settings/{level}/{id}',
    tags: ['data_retention_settings'],
    summary: 'Get scoped data retention settings',
    description: '**Permission required:** read_data_retention_settings',
    successDescription: 'Success',
  })
  .input(type({ level: type('string'), id: type('string') }))
  .output(DataRetentionModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataRetentionSettingsLevelId = os
  .route({
    method: 'DELETE',
    path: '/data_retention_settings/{level}/{id}',
    tags: ['data_retention_settings'],
    summary: 'Delete scoped sampling settings',
    description: '**Permission required:** edit_data_retention_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ level: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataRetentionSettingsLevelId = os
  .route({
    method: 'PATCH',
    path: '/data_retention_settings/{level}/{id}',
    tags: ['data_retention_settings'],
    summary: 'Update scoped data retention settings',
    description: '**Permission required:** edit_data_retention_settings',
    successDescription: 'Success',
  })
  .input(
    type({
      level: type('string'),
      id: type('string'),
      'settings?': type(DataRetentionAtomModelSchema).array(),
    }),
  )
  .output(DataRetentionModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
