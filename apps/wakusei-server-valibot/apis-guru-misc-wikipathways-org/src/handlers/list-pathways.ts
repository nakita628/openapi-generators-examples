import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListPathways = os
  .route({
    method: 'GET',
    path: '/listPathways',
    tags: ['Pathway list', 'All functions'],
    description: 'listPathways',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      organism: v.optional(v.string()),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
