import { os } from '@orpc/server'
import * as z from 'zod'

export const getFindPathwaysByText = os
  .route({
    method: 'GET',
    path: '/findPathwaysByText',
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByText',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      query: z.string(),
      species: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
