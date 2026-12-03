import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      'onlyId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(UserDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
