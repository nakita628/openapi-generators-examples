import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      users: v.string(),
      team_id: v.optional(v.string()),
      to_old: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        enterprise_id: v.string(),
        invalid_user_ids: v.optional(v.array(v.string())),
        ok: DefsOkTrueSchema,
        team_id: DefsTeamSchema,
        user_id_map: v.optional(v.any()),
      }),
      v.description('Schema for successful response from migration.exchange method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
