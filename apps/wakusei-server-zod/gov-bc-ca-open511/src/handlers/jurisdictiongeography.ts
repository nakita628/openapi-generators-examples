import { os } from '@orpc/server'
import * as z from 'zod'

export const getJurisdictiongeography = os
  .route({
    method: 'GET',
    path: '/jurisdictiongeography',
    tags: ['resources'],
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    successDescription: 'List of packages',
  })
  .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
