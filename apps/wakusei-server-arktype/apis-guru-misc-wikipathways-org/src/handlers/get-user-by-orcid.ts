import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetUserByOrcid = os
  .route({
    method: 'GET',
    path: '/getUserByOrcid',
    tags: ['User management', 'All functions'],
    description: 'getUserByOrcid',
    successDescription: 'everything ok',
  })
  .input(
    type({
      orcid: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
