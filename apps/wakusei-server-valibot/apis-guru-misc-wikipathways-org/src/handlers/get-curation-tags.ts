import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      pwId: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
