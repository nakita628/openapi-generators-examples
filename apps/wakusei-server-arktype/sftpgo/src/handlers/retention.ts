import { os } from '@orpc/server'
import { type } from 'arktype'
import { RetentionCheckSchema } from '../components'

export const getRetentionUsersChecks = os
  .route({
    method: 'GET',
    path: '/retention/users/checks',
    tags: ['data retention'],
    summary: 'Get retention checks',
    description: 'Returns the active retention checks',
    successDescription: 'successful operation',
  })
  .output(type(RetentionCheckSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
