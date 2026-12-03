import { os } from '@orpc/server'
import * as z from 'zod'

export const getCertificationsType = os
  .route({
    method: 'GET',
    path: '/certifications/{type}',
    tags: ['Certifications'],
    summary: 'Get certifications',
    description: 'Get a list of all certifications, including names, slugs, and descriptions.',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
