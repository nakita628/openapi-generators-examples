import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJurisdiction = os
  .route({
    method: 'GET',
    path: '/jurisdiction',
    tags: ['resources'],
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    successDescription: 'List of packages',
  })
  .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
