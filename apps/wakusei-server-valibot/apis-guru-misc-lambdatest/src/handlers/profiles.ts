import { os } from '@orpc/server'
import { ProfilesSchema } from '../components'

export const getProfiles = os
  .route({
    method: 'GET',
    path: '/profiles',
    tags: ['Get Profiles'],
    summary: 'Fetch login profiles',
    description: 'Fetch login profiles',
    successDescription: 'successful operation',
  })
  .output(ProfilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
