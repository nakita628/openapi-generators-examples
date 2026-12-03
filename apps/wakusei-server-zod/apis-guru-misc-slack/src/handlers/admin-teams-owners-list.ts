import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminTeamsOwnersList = os
  .route({
    method: 'GET',
    path: '/admin.teams.owners.list',
    tags: ['admin.teams.owners', 'admin'],
    description: 'List all of the owners on a given workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      team_id: z.string(),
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
