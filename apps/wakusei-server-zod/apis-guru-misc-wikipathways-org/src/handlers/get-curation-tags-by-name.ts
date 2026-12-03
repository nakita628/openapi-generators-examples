import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetCurationTagsByName = os
  .route({
    method: 'GET',
    path: '/getCurationTagsByName',
    tags: ['All functions', 'Pathway list', 'Curation tags'],
    description:
      'getCurationTagsByNameGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      tagName: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
