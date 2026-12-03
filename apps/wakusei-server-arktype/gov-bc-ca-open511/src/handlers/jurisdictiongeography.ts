import { os } from '@orpc/server'
import { type } from 'arktype'

export const getJurisdictiongeography = os
  .route({
    method: 'GET',
    path: '/jurisdictiongeography',
    tags: ['resources'],
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    successDescription: 'List of packages',
  })
  .input(type({ 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
