import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHello = os
  .route({ method: 'GET', path: '/hello' })
  .input(type({ name: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
