import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGlossaryPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/glossary/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
