import { os } from '@orpc/server'
import {
  AdminOnboardingUpdateDtoSchema,
  ReverseGeocodingStateResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

export const getSystemMetadataAdminOnboarding = os
  .route({
    method: 'GET',
    path: '/system-metadata/admin-onboarding',
    tags: ['System metadata'],
    summary: 'Retrieve admin onboarding',
    description: 'Retrieve the current admin onboarding status.',
  })
  .output(AdminOnboardingUpdateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemMetadataAdminOnboarding = os
  .route({
    method: 'POST',
    path: '/system-metadata/admin-onboarding',
    tags: ['System metadata'],
    summary: 'Update admin onboarding',
    description: 'Update the admin onboarding status.',
    successStatus: 204,
  })
  .input(AdminOnboardingUpdateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemMetadataReverseGeocodingState = os
  .route({
    method: 'GET',
    path: '/system-metadata/reverse-geocoding-state',
    tags: ['System metadata'],
    summary: 'Retrieve reverse geocoding state',
    description: 'Retrieve the current state of the reverse geocoding import.',
  })
  .output(ReverseGeocodingStateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemMetadataVersionCheckState = os
  .route({
    method: 'GET',
    path: '/system-metadata/version-check-state',
    tags: ['System metadata'],
    summary: 'Retrieve version check state',
    description: 'Retrieve the current state of the version check process.',
  })
  .output(VersionCheckStateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
