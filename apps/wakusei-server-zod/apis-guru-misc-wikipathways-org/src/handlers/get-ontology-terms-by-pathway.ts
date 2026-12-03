import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetOntologyTermsByPathway = os
  .route({
    method: 'GET',
    path: '/getOntologyTermsByPathway',
    tags: ['Pathway information', 'Curation tags', 'All functions'],
    description: 'getOntologyTermsByPathway',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
