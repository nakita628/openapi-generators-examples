import { os } from '@orpc/server'
import * as z from 'zod'
import { UserDetailsSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Account'],
    summary: 'Get current user profile',
    description: 'Get details about the current authenticated User.\n',
    successDescription: 'Current user details',
  })
  .input(z.object({ onlyId: z.stringbool().default(false).exactOptional() }))
  .output(UserDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
