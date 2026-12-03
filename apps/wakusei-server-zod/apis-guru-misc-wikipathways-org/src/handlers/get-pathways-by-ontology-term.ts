import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPathwaysByOntologyTerm = os
  .route({
    method: 'GET',
    path: '/getPathwaysByOntologyTerm',
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
    description: 'getPathwaysByOntologyTerm',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      term: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
