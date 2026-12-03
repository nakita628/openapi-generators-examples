import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      tagName: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
