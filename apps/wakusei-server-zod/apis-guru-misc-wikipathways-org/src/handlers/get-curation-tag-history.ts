import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetCurationTagHistory = os
  .route({
    method: 'GET',
    path: '/getCurationTagHistory',
    tags: ['All functions', 'History', 'Curation tags'],
    description: 'getCurationTagHistory',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      timestamp: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
