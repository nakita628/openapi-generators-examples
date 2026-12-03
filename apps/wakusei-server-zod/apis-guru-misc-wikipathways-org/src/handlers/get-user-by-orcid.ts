import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetUserByOrcid = os
  .route({
    method: 'GET',
    path: '/getUserByOrcid',
    tags: ['User management', 'All functions'],
    description: 'getUserByOrcid',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      orcid: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
