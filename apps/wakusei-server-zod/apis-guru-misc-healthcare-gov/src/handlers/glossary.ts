import { os } from '@orpc/server'
import * as z from 'zod'

export const getGlossaryPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/glossary/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
