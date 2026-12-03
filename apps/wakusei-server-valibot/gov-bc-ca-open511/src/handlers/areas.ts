import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAreas = os
  .route({
    method: 'GET',
    path: '/areas',
    tags: ['resources'],
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    successDescription: 'List of packages',
  })
  .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
