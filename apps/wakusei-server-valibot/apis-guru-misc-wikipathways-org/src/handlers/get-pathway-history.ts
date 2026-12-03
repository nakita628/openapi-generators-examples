import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPathwayHistory = os
  .route({
    method: 'GET',
    path: '/getPathwayHistory',
    tags: ['History', 'All functions'],
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      timestamp: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
