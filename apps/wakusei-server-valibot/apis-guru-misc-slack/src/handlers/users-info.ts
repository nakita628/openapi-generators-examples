import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersInfo = os
  .route({
    method: 'GET',
    path: '/users.info',
    tags: ['users'],
    description: 'Gets information about a user.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      include_locale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
      v.description('Schema for successful response from users.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
