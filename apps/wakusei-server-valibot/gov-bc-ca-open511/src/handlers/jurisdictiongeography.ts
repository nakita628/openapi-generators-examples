import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJurisdictiongeography = os
  .route({
    method: 'GET',
    path: '/jurisdictiongeography',
    tags: ['resources'],
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    successDescription: 'List of packages',
  })
  .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
