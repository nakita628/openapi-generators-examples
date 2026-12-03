import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetOntologyTermsByPathway = os
  .route({
    method: 'GET',
    path: '/getOntologyTermsByPathway',
    tags: ['Pathway information', 'Curation tags', 'All functions'],
    description: 'getOntologyTermsByPathway',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
