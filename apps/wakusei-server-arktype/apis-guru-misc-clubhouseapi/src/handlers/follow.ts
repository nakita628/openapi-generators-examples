import { os } from '@orpc/server'
import { type } from 'arktype'

export const postFollow = os
  .route({ method: 'POST', path: '/follow', summary: 'follows a user', successStatus: 201 })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
