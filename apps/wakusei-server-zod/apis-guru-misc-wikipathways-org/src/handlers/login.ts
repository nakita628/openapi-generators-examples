import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      name: z.string(),
      pass: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
