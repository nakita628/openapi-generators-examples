import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFindPathwaysByText = os
  .route({
    method: 'GET',
    path: '/findPathwaysByText',
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByText',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      query: v.string(),
      species: v.optional(v.string()),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
