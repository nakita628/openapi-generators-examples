import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProfileSchema } from '../components'

export const getProfilesProfileId = os
  .route({ method: 'GET', path: '/profiles/{profileId}', successDescription: '200 response' })
  .input(v.object({ profileId: v.string() }))
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfilesProfileId = os
  .route({ method: 'PATCH', path: '/profiles/{profileId}', successDescription: '200 response' })
  .input(v.object({ profileId: v.string() }))
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
