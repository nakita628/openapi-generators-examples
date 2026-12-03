import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

export const getTeamIntegrationLogs = os
  .route({
    method: 'GET',
    path: '/team.integrationLogs',
    tags: ['team'],
    description: 'Gets the integration logs for the current team.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'app_id?': type('string'),
      'change_type?': type('string'),
      'count?': type('string'),
      'page?': type('string'),
      'service_id?': type('string'),
      'user?': type('string'),
    }),
  )
  .output(
    type({
      logs: type(
        type(
          type({
            'admin_app_id?': DefsAppIdSchema,
            app_id: DefsAppIdSchema,
            app_type: 'string',
            change_type: 'string',
            'channel?': DefsChannelSchema,
            date: 'string',
            scope: 'string',
            'service_id?': 'string',
            'service_type?': 'string',
            user_id: DefsUserIdSchema,
            user_name: 'string',
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from team.integrationLogs method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
