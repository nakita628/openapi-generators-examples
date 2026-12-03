import { os } from '@orpc/server'
import { CurrentUserSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['auth'],
    summary: 'get current user',
    successDescription: 'user',
  })
  .output(CurrentUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
