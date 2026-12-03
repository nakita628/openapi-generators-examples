import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminAppsRestrictedList = os
  .route({
    method: 'GET',
    path: '/admin.apps.restricted.list',
    tags: ['admin.apps.restricted', 'admin'],
    description: 'List restricted apps for an org or workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      team_id: z.string().exactOptional(),
      enterprise_id: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
