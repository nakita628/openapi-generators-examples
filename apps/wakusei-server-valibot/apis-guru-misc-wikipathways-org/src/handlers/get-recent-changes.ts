import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetRecentChanges = os
  .route({
    method: 'GET',
    path: '/getRecentChanges',
    tags: ['History', 'All functions'],
    description:
      'getRecentChangesGet the recently changed pathways.<br>Note: the recent changes table only retains items for a limited time (2 months), so there is no guarantee that you will get all changes when the timestamp points to a date that is more than 2 months in the past.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      timestamp: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
