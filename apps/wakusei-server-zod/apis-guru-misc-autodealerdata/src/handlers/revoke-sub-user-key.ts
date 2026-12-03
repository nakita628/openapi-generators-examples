import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ apiID: z.string(), apiKey: z.string(), subUserKeyUUID: z.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
