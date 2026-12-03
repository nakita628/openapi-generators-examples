import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getUsersConversations = os
  .route({
    method: 'GET',
    path: '/users.conversations',
    tags: ['users'],
    description: 'List conversations the calling user may access.',
    successDescription:
      'Typical success response with only public channels. Note how `num_members` and `is_member` are not returned like typical `conversations` objects.',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      user: v.optional(v.string()),
      types: v.optional(v.string()),
      exclude_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        channels: v.pipe(
          v.array(ObjsConversationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
      }),
      v.description(
        'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
