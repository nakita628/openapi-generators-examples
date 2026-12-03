import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      team_id: v.optional(v.string()),
      cursor: v.optional(v.string()),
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
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
