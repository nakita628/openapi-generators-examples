import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFindInteractions = os
  .route({
    method: 'GET',
    path: '/findInteractions',
    tags: ['Search', 'All functions'],
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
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
