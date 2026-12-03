import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

export const getUsersList = os
  .route({
    method: 'GET',
    path: '/users.list',
    tags: ['users'],
    description: 'Lists all users in a Slack team.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      include_locale: v.optional(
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
      v.strictObject({
        cache_ts: v.pipe(v.number(), v.integer()),
        members: v.pipe(
          v.array(ObjsUserSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        response_metadata: v.optional(ObjsResponseMetadataSchema),
      }),
      v.description('Schema for successful response from users.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
