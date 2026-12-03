import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getDndTeamInfo = os
  .route({
    method: 'GET',
    path: '/dnd.teamInfo',
    tags: ['dnd'],
    description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string().exactOptional(), users: z.string().exactOptional() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
