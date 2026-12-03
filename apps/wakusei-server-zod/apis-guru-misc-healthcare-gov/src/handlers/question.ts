import { os } from '@orpc/server'
import * as z from 'zod'

export const getQuestionPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/question/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
