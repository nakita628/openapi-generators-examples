import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPathwaysByParentOntologyTerm = os
  .route({
    method: 'GET',
    path: '/getPathwaysByParentOntologyTerm',
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
    description: 'getPathwaysByParentOntologyTerm',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      term: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
