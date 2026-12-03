import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

export const putRevokeSubUserKey = os
  .route({
    method: 'PUT',
    path: '/revokeSubUserKey',
    tags: ['Authentication'],
    summary: 'Revoke a Sub User Key associated with your account.',
    description: 'Revoke a SubUser API Key with the given UUID. This action can not be undone.',
    successDescription: 'Successful Response',
  })
  .input(type({ apiID: type('string'), apiKey: type('string'), subUserKeyUUID: type('string') }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
