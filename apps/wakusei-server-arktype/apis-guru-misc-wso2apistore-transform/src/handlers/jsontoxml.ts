import { os } from '@orpc/server'
import { type } from 'arktype'

export const postJsontoxml = os
  .route({ method: 'POST', path: '/jsontoxml' })
  .input(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
