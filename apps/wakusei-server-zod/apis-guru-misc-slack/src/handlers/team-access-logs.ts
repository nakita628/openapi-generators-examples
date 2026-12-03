import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsUserIdSchema, ObjsPagingSchema } from '../components'

export const getTeamAccessLogs = os
  .route({
    method: 'GET',
    path: '/team.accessLogs',
    tags: ['team'],
    description: 'Gets the access logs for the current team.',
    successDescription: 'This response demonstrates pagination and two access log entries.',
  })
  .input(
    z.object({
      token: z.string(),
      before: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        logins: z
          .array(
            z.strictObject({
              count: z.int(),
              country: z.string().nullable(),
              date_first: z.int(),
              date_last: z.int(),
              ip: z.string().nullable(),
              isp: z.string().nullable(),
              region: z.string().nullable(),
              user_agent: z.string(),
              user_id: DefsUserIdSchema,
              username: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      })
      .meta({ description: 'Schema for successful response from team.accessLogs method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
