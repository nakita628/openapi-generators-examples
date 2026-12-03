import { os } from '@orpc/server'
import * as z from 'zod'

export const getJurisdiction = os
  .route({
    method: 'GET',
    path: '/jurisdiction',
    tags: ['resources'],
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    successDescription: 'List of packages',
  })
  .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
