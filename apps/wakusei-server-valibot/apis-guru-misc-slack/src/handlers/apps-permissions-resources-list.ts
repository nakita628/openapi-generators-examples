import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        ok: DefsOkTrueSchema,
        resources: v.array(v.partial(v.object({ id: v.string(), type: v.string() }))),
        response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
      }),
      v.description('Schema for successful response apps.permissions.resources.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
