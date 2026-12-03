import { os } from '@orpc/server'
import * as z from 'zod'

export const getPlusModels = os
  .route({
    method: 'GET',
    path: '/plus/models',
    tags: ['App'],
    summary: 'Plusmodels',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ filterByCurrentModelDetector: z.stringbool().default(false).exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlusValidate = os
  .route({
    method: 'POST',
    path: '/plus/validate',
    tags: ['App'],
    summary: 'Validate Plus Key',
    description:
      '**Access:** Admin role required.\n\nValidate the configured Frigate+ API key with the Frigate+ server.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
