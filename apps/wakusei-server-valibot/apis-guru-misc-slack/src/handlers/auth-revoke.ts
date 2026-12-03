import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAuthRevoke = os
  .route({
    method: 'GET',
    path: '/auth.revoke',
    tags: ['auth'],
    description: 'Revokes a token.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      test: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, revoked: v.boolean() }),
      v.description('Schema for successful response from auth.revoke method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
