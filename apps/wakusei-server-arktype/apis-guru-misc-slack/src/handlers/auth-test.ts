import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'bot_id?': DefsBotIdSchema,
      'is_enterprise_install?': 'boolean',
      ok: DefsOkTrueSchema,
      team: 'string',
      team_id: DefsTeamSchema,
      url: 'string',
      user: 'string',
      user_id: DefsUserIdSchema,
      '+': 'reject',
    }).describe('Schema for successful response auth.test method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
