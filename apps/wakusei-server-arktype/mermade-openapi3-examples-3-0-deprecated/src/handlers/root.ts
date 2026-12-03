import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({ method: 'GET', path: '/', deprecated: true })
  .input(type({ 'test?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
