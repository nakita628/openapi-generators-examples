import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCertificationsType = os
  .route({
    method: 'GET',
    path: '/certifications/{type}',
    tags: ['Certifications'],
    summary: 'Get certifications',
    description: 'Get a list of all certifications, including names, slugs, and descriptions.',
  })
  .input(v.object({ type: v.picklist(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
