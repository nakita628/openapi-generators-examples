import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      onlyId: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(UserDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
