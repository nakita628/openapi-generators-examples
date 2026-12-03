import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsUsersList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.users.list',
    tags: ['apps.permissions.users', 'apps'],
    description: 'Returns list of user grants and corresponding scopes this app has on a team.',
    successDescription: 'Typical successful paginated response',
  })
  .input(
    z.object({
      token: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
