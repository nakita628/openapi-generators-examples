import { os } from '@orpc/server'
import * as z from 'zod'

export const getAreas = os
  .route({
    method: 'GET',
    path: '/areas',
    tags: ['resources'],
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    successDescription: 'List of packages',
  })
  .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
