import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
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
      cursor: v.optional(v.string()),
      team_id: v.optional(v.string()),
      enterprise_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
