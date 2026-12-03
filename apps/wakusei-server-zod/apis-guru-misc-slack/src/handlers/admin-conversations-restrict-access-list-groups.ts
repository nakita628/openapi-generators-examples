import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsRestrictAccessListGroups = os
  .route({
    method: 'GET',
    path: '/admin.conversations.restrictAccess.listGroups',
    tags: ['admin.conversations.restrictAccess', 'admin'],
    description: 'List all IDP Groups linked to a channel',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({ token: z.string(), channel_id: z.string(), team_id: z.string().exactOptional() }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
