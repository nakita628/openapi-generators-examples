import { os } from '@orpc/server'
import * as z from 'zod'

export const getFindInteractions = os
  .route({
    method: 'GET',
    path: '/findInteractions',
    tags: ['Search', 'All functions'],
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      query: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
