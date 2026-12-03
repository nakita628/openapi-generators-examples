import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'token?': type('string'),
      'channel?': type('string'),
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_num_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.info',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
