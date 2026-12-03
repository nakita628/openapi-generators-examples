import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPathway = os
  .route({
    method: 'GET',
    path: '/getPathway',
    tags: ['Pathway information', 'All functions'],
    description: 'getPathway',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
