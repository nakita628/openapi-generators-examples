import { os } from '@orpc/server'
import * as v from 'valibot'

export const postFollow = os
  .route({ method: 'POST', path: '/follow', summary: 'follows a user', successStatus: 201 })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
