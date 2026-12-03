import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsBotIdSchema, DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

export const getAuthTest = os
  .route({
    method: 'GET',
    path: '/auth.test',
    tags: ['auth'],
    description: 'Checks authentication & identity.',
    successDescription: 'Standard success response when used with a user token',
  })
  .output(
    v.pipe(
      v.strictObject({
        bot_id: v.optional(DefsBotIdSchema),
        is_enterprise_install: v.optional(v.boolean()),
        ok: DefsOkTrueSchema,
        team: v.string(),
        team_id: DefsTeamSchema,
        url: v.string(),
        user: v.string(),
        user_id: DefsUserIdSchema,
      }),
      v.description('Schema for successful response auth.test method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
