import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getDndTeamInfo = os
  .route({
    method: 'GET',
    path: '/dnd.teamInfo',
    tags: ['dnd'],
    description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.optional(v.string()), users: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
