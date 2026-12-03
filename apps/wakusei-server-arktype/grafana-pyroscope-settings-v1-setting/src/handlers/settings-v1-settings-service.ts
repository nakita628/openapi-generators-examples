import { os } from '@orpc/server'
import {
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1DeleteSettingsResponseSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1GetSettingsResponseSchema,
  SettingsV1SetSettingsRequestSchema,
  SettingsV1SetSettingsResponseSchema,
} from '../components'

export const postSettingsV1SettingsServiceDelete = os
  .route({
    method: 'POST',
    path: '/settings.v1.SettingsService/Delete',
    tags: ['settings.v1.SettingsService'],
    summary: 'Delete',
    successDescription: 'Success',
  })
  .input(SettingsV1DeleteSettingsRequestSchema)
  .output(SettingsV1DeleteSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsV1SettingsServiceGet = os
  .route({
    method: 'POST',
    path: '/settings.v1.SettingsService/Get',
    tags: ['settings.v1.SettingsService'],
    summary: 'Get',
    successDescription: 'Success',
  })
  .input(SettingsV1GetSettingsRequestSchema)
  .output(SettingsV1GetSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsV1SettingsServiceSet = os
  .route({
    method: 'POST',
    path: '/settings.v1.SettingsService/Set',
    tags: ['settings.v1.SettingsService'],
    summary: 'Set',
    successDescription: 'Success',
  })
  .input(SettingsV1SetSettingsRequestSchema)
  .output(SettingsV1SetSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
