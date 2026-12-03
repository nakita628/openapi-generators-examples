import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminTeamsAdminsList = os
  .route({
    method: 'GET',
    path: '/admin.teams.admins.list',
    tags: ['admin.teams.admins', 'admin'],
    description: 'List all of the admins on a given workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      team_id: z.string(),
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
