import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      include_locale: z.stringbool().exactOptional(),
      include_num_members: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response conversations.info' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
