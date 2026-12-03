import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStatus = os
  .route({ method: 'GET', path: '/status', tags: ['status'] })
  .input(type({ msg_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
