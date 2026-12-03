import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPathwayInfo = os
  .route({
    method: 'GET',
    path: '/getPathwayInfo',
    tags: ['Pathway information', 'All functions'],
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
