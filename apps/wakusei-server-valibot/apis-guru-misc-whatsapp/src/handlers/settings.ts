import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApplicationSettingsSchema,
  BackupSettingsRequestBodySchema,
  BackupSettingsResponseSchema,
  BusinessProfileSchema,
  EnableTwoStepRequestBodySchema,
  GetBusinessProfileResponseSchema,
  GetMediaProvidersResponseSchema,
  GetProfileAboutResponseSchema,
  GetProfilePhotoResponseSchema,
  MediaProviderSchema,
  ProfileAboutSchema,
  ResponseSchema,
  RestoreSettingsRequestBodySchema,
} from '../components'

export const postSettingsAccountTwoStep = os
  .route({
    method: 'POST',
    path: '/settings/account/two-step',
    tags: ['Two-Step Verification'],
    summary: 'Enable-Two-Step',
  })
  .input(EnableTwoStepRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsAccountTwoStep = os
  .route({
    method: 'DELETE',
    path: '/settings/account/two-step',
    tags: ['Two-Step Verification'],
    summary: 'Disable-Two-Step',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsApplication = os
  .route({
    method: 'GET',
    path: '/settings/application',
    tags: ['Application'],
    summary: 'Get-Application-Settings',
  })
  .output(ApplicationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsApplication = os
  .route({
    method: 'DELETE',
    path: '/settings/application',
    tags: ['Application'],
    summary: 'Reset-Application-Settings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsApplication = os
  .route({
    method: 'PATCH',
    path: '/settings/application',
    tags: ['Application'],
    summary: 'Update-Application-Settings',
    description:
      'If a field is not present in the request, no change is made to that setting. For example, if on_call_pager is not sent with the request, the existing configuration for on_call_pager is unchanged.',
  })
  .input(ApplicationSettingsSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsApplicationMediaProviders = os
  .route({
    method: 'GET',
    path: '/settings/application/media/providers',
    tags: ['Application'],
    summary: 'Get-Media-Providers',
  })
  .output(GetMediaProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsApplicationMediaProviders = os
  .route({
    method: 'POST',
    path: '/settings/application/media/providers',
    tags: ['Application'],
    summary: 'Update-Media-Providers',
  })
  .input(v.pipe(v.array(MediaProviderSchema), v.description('')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsApplicationMediaProvidersProviderName = os
  .route({
    method: 'DELETE',
    path: '/settings/application/media/providers/{ProviderName}',
    tags: ['Application'],
    summary: 'Delete-Media-Providers',
  })
  .input(v.object({ ProviderName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsBackup = os
  .route({
    method: 'POST',
    path: '/settings/backup',
    tags: ['Backup/Restore'],
    summary: 'Backup-Settings',
  })
  .input(BackupSettingsRequestBodySchema)
  .output(BackupSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsBusinessProfile = os
  .route({
    method: 'GET',
    path: '/settings/business/profile',
    tags: ['Business Profile'],
    summary: 'Get-Business-Profile',
  })
  .output(GetBusinessProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsBusinessProfile = os
  .route({
    method: 'POST',
    path: '/settings/business/profile',
    tags: ['Business Profile'],
    summary: 'Update-Business-Profile',
  })
  .input(BusinessProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsProfileAbout = os
  .route({
    method: 'GET',
    path: '/settings/profile/about',
    tags: ['Profile'],
    summary: 'Get-Profile-About',
  })
  .output(GetProfileAboutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsProfileAbout = os
  .route({
    method: 'PATCH',
    path: '/settings/profile/about',
    tags: ['Profile'],
    summary: 'Update-Profile-About',
  })
  .input(ProfileAboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsProfilePhoto = os
  .route({
    method: 'GET',
    path: '/settings/profile/photo',
    tags: ['Profile'],
    summary: 'Get-Profile-Photo',
  })
  .input(v.object({ format: v.optional(v.string()) }))
  .output(GetProfilePhotoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsProfilePhoto = os
  .route({
    method: 'POST',
    path: '/settings/profile/photo',
    tags: ['Profile'],
    summary: 'Update-Profile-Photo',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsProfilePhoto = os
  .route({ method: 'DELETE', path: '/settings/profile/photo', summary: 'Delete-Profile-Photo' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRestore = os
  .route({
    method: 'POST',
    path: '/settings/restore',
    tags: ['Backup/Restore'],
    summary: 'Restore-Settings',
  })
  .input(RestoreSettingsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
