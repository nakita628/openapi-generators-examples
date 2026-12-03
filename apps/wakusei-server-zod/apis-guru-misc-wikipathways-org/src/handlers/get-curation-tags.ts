import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetCurationTags = os
  .route({
    method: 'GET',
    path: '/getCurationTags',
    tags: ['All functions', 'Pathway information', 'Curation tags'],
    description:
      'getCurationTagsGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
