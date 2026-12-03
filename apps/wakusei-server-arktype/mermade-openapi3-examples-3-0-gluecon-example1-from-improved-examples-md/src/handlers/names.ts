import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNames = os
  .route({ method: 'GET', path: '/names' })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
