import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      app_id: v.optional(v.string()),
      change_type: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
      service_id: v.optional(v.string()),
      user: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        logs: v.pipe(
          v.array(
            v.strictObject({
              admin_app_id: v.optional(DefsAppIdSchema),
              app_id: DefsAppIdSchema,
              app_type: v.string(),
              change_type: v.string(),
              channel: v.optional(DefsChannelSchema),
              date: v.string(),
              scope: v.string(),
              service_id: v.optional(v.string()),
              service_type: v.optional(v.string()),
              user_id: DefsUserIdSchema,
              user_name: v.string(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      v.description('Schema for successful response from team.integrationLogs method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
