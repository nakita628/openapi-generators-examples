import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetCurationTagHistory = os
  .route({
    method: 'GET',
    path: '/getCurationTagHistory',
    tags: ['All functions', 'History', 'Curation tags'],
    description: 'getCurationTagHistory',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      timestamp: v.optional(v.string()),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
