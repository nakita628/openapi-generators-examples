import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCancelbabelBoxId = os
  .route({ method: 'GET', path: '/cancelbabel/{boxId}', tags: ['babel-fee-controller'] })
  .input(type({ boxId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
