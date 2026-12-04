import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(RetentionCheckSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
