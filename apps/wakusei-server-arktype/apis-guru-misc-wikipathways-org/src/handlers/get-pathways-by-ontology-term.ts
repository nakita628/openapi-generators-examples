import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPathwaysByOntologyTerm = os
  .route({
    method: 'GET',
    path: '/getPathwaysByOntologyTerm',
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
    description: 'getPathwaysByOntologyTerm',
    successDescription: 'everything ok',
  })
  .input(
    type({
      term: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
