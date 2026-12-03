import { os } from '@orpc/server'
import * as z from 'zod'

export const getRemoveOntologyTag = os
  .route({
    method: 'GET',
    path: '/removeOntologyTag',
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'removeOntologyTag',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      termId: z.string(),
      auth: z.string(),
      user: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
