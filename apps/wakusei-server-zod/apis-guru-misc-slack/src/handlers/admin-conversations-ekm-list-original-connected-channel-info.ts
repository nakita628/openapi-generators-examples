import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsEkmListOriginalConnectedChannelInfo = os
  .route({
    method: 'GET',
    path: '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
    tags: ['admin.conversations.ekm', 'admin'],
    description:
      'List all disconnected channels—i.e., channels that were once connected to other workspaces and then disconnected—and the corresponding original channel IDs for key revocation with EKM.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      channel_ids: z.string().exactOptional(),
      team_ids: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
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
