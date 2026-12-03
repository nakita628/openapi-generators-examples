import { os } from '@orpc/server'
import { UserSchema } from '../components'

export const getUser = os
  .route({ method: 'GET', path: '/user', tags: ['user'], summary: 'Get the current user' })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
