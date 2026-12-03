import { os } from '@orpc/server'
import * as z from 'zod'

export const getRemoveCurationTag = os
  .route({
    method: 'GET',
    path: '/removeCurationTag',
    tags: ['All functions', 'Search'],
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      tagName: z.string(),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
