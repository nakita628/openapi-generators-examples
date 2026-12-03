import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRemoveCurationTag = os
  .route({
    method: 'GET',
    path: '/removeCurationTag',
    tags: ['All functions', 'Search'],
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      tagName: v.string(),
      auth: v.string(),
      username: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
