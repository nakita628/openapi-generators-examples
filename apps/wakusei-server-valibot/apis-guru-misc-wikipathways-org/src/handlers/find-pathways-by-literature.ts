import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFindPathwaysByLiterature = os
  .route({
    method: 'GET',
    path: '/findPathwaysByLiterature',
    tags: ['Search', 'All functions'],
    description: 'findPathwaysByLiterature',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      query: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
