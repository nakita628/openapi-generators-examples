import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPathwaysByParentOntologyTerm = os
  .route({
    method: 'GET',
    path: '/getPathwaysByParentOntologyTerm',
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
    description: 'getPathwaysByParentOntologyTerm',
    successDescription: 'everything ok',
  })
  .input(
    type({
      term: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
