import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      token: type('string'),
      users: type('string'),
      'team_id?': type('string'),
      'to_old?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      enterprise_id: 'string',
      'invalid_user_ids?': 'string[]',
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      'user_id_map?': 'unknown',
      '+': 'delete',
    }).describe('Schema for successful response from migration.exchange method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
