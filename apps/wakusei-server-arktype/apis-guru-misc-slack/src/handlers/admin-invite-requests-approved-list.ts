import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'team_id?': type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
