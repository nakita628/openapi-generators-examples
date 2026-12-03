import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRemoveOntologyTag = os
  .route({
    method: 'GET',
    path: '/removeOntologyTag',
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'removeOntologyTag',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      termId: type('string'),
      auth: type('string'),
      user: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
