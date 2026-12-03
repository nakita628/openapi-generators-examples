import { os } from '@orpc/server'

export const getAboutReleaseNotes = os
  .route({
    method: 'GET',
    path: '/about/release_notes',
    tags: ['about'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAboutVersion = os
  .route({ method: 'GET', path: '/about/version', tags: ['about'], successDescription: 'Success' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
