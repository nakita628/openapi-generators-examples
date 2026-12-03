import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListOrganisms = os
  .route({
    method: 'GET',
    path: '/listOrganisms',
    tags: ['Organism list', 'All functions'],
    description: 'listOrganisms',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
