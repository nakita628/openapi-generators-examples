import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string(),
      app_id: z.string().exactOptional(),
      change_type: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      service_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        logs: z
          .array(
            z.strictObject({
              admin_app_id: DefsAppIdSchema.exactOptional(),
              app_id: DefsAppIdSchema,
              app_type: z.string(),
              change_type: z.string(),
              channel: DefsChannelSchema.exactOptional(),
              date: z.string(),
              scope: z.string(),
              service_id: z.string().exactOptional(),
              service_type: z.string().exactOptional(),
              user_id: DefsUserIdSchema,
              user_name: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      })
      .meta({ description: 'Schema for successful response from team.integrationLogs method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
