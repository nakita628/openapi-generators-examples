import { os } from '@orpc/server'
import {
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
} from '../components'

export const getSettingsApi = os
  .route({
    method: 'GET',
    path: '/settings/api',
    tags: ['settings'],
    summary: "Get instance's global settings for api",
    successDescription: 'GeneralAPISettings',
  })
  .output(GeneralAPISettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsAttachment = os
  .route({
    method: 'GET',
    path: '/settings/attachment',
    tags: ['settings'],
    summary: "Get instance's global settings for Attachment",
    successDescription: 'GeneralAttachmentSettings',
  })
  .output(GeneralAttachmentSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsRepository = os
  .route({
    method: 'GET',
    path: '/settings/repository',
    tags: ['settings'],
    summary: "Get instance's global settings for repositories",
    successDescription: 'GeneralRepoSettings',
  })
  .output(GeneralRepoSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsUi = os
  .route({
    method: 'GET',
    path: '/settings/ui',
    tags: ['settings'],
    summary: "Get instance's global settings for ui",
    successDescription: 'GeneralUISettings',
  })
  .output(GeneralUISettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
