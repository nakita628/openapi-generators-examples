import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const getMigrationExchange = os
  .route({
    method: 'GET',
    path: '/migration.exchange',
    tags: ['migration'],
    description: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
    successDescription: 'Typical success response when mappings exist for the specified user IDs',
  })
  .input(
    z.object({
      token: z.string(),
      users: z.string(),
      team_id: z.string().exactOptional(),
      to_old: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({
        enterprise_id: z.string(),
        invalid_user_ids: z.array(z.string()).exactOptional(),
        ok: DefsOkTrueSchema,
        team_id: DefsTeamSchema,
        user_id_map: z.any().exactOptional(),
      })
      .meta({ description: 'Schema for successful response from migration.exchange method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
