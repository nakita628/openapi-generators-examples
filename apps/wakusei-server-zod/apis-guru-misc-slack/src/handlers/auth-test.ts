import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({
        bot_id: DefsBotIdSchema.exactOptional(),
        is_enterprise_install: z.boolean().exactOptional(),
        ok: DefsOkTrueSchema,
        team: z.string(),
        team_id: DefsTeamSchema,
        url: z.string(),
        user: z.string(),
        user_id: DefsUserIdSchema,
      })
      .meta({ description: 'Schema for successful response auth.test method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
