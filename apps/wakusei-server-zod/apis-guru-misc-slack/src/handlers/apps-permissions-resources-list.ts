import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsResourcesList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.resources.list',
    tags: ['apps.permissions.resources', 'apps'],
    description: 'Returns list of resource grants this app has on a team.',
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
      .looseObject({
        ok: DefsOkTrueSchema,
        resources: z.array(
          z.object({ id: z.string().exactOptional(), type: z.string().exactOptional() }),
        ),
        response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
      })
      .meta({
        description: 'Schema for successful response apps.permissions.resources.list method',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
