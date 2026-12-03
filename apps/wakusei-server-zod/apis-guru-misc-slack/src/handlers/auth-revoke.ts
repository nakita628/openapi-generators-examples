import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAuthRevoke = os
  .route({
    method: 'GET',
    path: '/auth.revoke',
    tags: ['auth'],
    description: 'Revokes a token.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), test: z.stringbool().exactOptional() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, revoked: z.boolean() })
      .meta({ description: 'Schema for successful response from auth.revoke method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
