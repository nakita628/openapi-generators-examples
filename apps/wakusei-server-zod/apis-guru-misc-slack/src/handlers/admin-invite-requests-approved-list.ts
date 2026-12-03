import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminInviteRequestsApprovedList = os
  .route({
    method: 'GET',
    path: '/admin.inviteRequests.approved.list',
    tags: ['admin.inviteRequests.approved', 'admin'],
    description: 'List all approved workspace invite requests.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      team_id: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
