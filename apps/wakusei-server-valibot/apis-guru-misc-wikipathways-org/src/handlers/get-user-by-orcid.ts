import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetUserByOrcid = os
  .route({
    method: 'GET',
    path: '/getUserByOrcid',
    tags: ['User management', 'All functions'],
    description: 'getUserByOrcid',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      orcid: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
