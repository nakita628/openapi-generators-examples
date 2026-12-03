import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetXrefList = os
  .route({
    method: 'GET',
    path: '/getXrefList',
    tags: ['Download', 'All functions'],
    description: 'getXrefList',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      code: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
