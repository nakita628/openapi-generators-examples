import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      name: v.string(),
      pass: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
