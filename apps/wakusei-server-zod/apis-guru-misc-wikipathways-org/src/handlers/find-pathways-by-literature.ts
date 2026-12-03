import { os } from '@orpc/server'
import * as z from 'zod'

export const getFindPathwaysByLiterature = os
  .route({
    method: 'GET',
    path: '/findPathwaysByLiterature',
    tags: ['Search', 'All functions'],
    description: 'findPathwaysByLiterature',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      query: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
