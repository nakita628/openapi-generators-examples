import { os } from '@orpc/server'
import * as z from 'zod'

export const getListOrganisms = os
  .route({
    method: 'GET',
    path: '/listOrganisms',
    tags: ['Organism list', 'All functions'],
    description: 'listOrganisms',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
