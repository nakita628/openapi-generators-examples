import { os } from '@orpc/server'
import * as z from 'zod'

export const postFollow = os
  .route({ method: 'POST', path: '/follow', summary: 'follows a user', successStatus: 201 })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
