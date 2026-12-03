import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getConversationsList = os
  .route({
    method: 'GET',
    path: '/conversations.list',
    tags: ['conversations'],
    description: 'Lists all channels in a Slack team.',
    successDescription: 'Typical success response with only public channels',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      exclude_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      types: v.optional(v.string()),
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
      v.strictObject({
        channels: v.pipe(
          v.array(ObjsConversationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
      }),
      v.description('Schema for successful response from conversations.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
