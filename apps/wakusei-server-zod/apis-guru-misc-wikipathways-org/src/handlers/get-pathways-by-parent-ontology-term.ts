import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPathwaysByParentOntologyTerm = os
  .route({
    method: 'GET',
    path: '/getPathwaysByParentOntologyTerm',
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
    description: 'getPathwaysByParentOntologyTerm',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      term: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
