import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPathwayHistory = os
  .route({
    method: 'GET',
    path: '/getPathwayHistory',
    tags: ['History', 'All functions'],
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      timestamp: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
