import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getConversationsInfo = os
  .route({
    method: 'GET',
    path: '/conversations.info',
    tags: ['conversations'],
    description: 'Retrieve information about a conversation.',
    successDescription:
      'Typical success response for a public channel. (Also, a response from a private channel and a multi-party IM is very similar to this example.)',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      channel: v.optional(v.string()),
      include_locale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_num_members: v.optional(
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
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response conversations.info'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
