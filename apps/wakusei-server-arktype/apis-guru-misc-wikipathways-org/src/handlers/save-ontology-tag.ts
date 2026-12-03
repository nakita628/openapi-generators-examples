import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSaveOntologyTag = os
  .route({
    method: 'GET',
    path: '/saveOntologyTag',
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'saveOntologyTag',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      term: type('string'),
      termId: type('string'),
      auth: type('string'),
      user: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
