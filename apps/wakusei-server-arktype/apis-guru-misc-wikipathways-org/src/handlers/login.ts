import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogin = os
  .route({
    method: 'GET',
    path: '/login',
    tags: ['User management', 'All functions'],
    description:
      'loginStart a logged in session, using an existing WikiPathways account. This function will return an authentication code that can be used to excecute methods that need authentication (e.g. updatePathway).',
    successDescription: 'everything ok',
  })
  .input(
    type({
      name: type('string'),
      pass: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
