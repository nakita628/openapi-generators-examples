import { os } from '@orpc/server'
import * as z from 'zod'

export const getPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStateNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{stateName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
