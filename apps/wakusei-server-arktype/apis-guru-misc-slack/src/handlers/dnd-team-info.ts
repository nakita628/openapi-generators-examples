import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getDndTeamInfo = os
  .route({
    method: 'GET',
    path: '/dnd.teamInfo',
    tags: ['dnd'],
    description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    successDescription: 'Typical success response',
  })
  .input(type({ 'token?': type('string'), 'users?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
