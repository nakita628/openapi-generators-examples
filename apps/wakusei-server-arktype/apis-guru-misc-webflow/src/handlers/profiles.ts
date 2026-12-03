import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProfileSchema } from '../components'

export const getProfilesProfileId = os
  .route({ method: 'GET', path: '/profiles/{profileId}', successDescription: '200 response' })
  .input(type({ profileId: type('string') }))
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfilesProfileId = os
  .route({ method: 'PATCH', path: '/profiles/{profileId}', successDescription: '200 response' })
  .input(type({ profileId: type('string') }))
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
