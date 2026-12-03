import { os } from '@orpc/server'
import * as z from 'zod'

export const getListPathways = os
  .route({
    method: 'GET',
    path: '/listPathways',
    tags: ['Pathway list', 'All functions'],
    description: 'listPathways',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      organism: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
