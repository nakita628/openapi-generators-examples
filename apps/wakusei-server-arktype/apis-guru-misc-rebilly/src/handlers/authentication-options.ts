import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthenticationOptionsSchema } from '../components'

export const getAuthenticationOptions = os
  .route({
    method: 'GET',
    path: '/authentication-options',
    tags: ['Customer Authentication'],
    summary: 'Read current authentication options',
    description: 'Read current authentication options.\n',
    successDescription: 'Current authentication options was retrieved successfully.',
  })
  .output(type(AuthenticationOptionsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticationOptions = os
  .route({
    method: 'PUT',
    path: '/authentication-options',
    tags: ['Customer Authentication'],
    summary: 'Change authentication options',
    description: 'Change options.\n',
    successDescription: 'Authentication Options were updated.',
  })
  .input(AuthenticationOptionsSchema)
  .output(AuthenticationOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
