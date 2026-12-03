import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsResourcesListRouter = t.router({
  getAppsPermissionsResourcesList: t.procedure
    .input(
      v.object({
        token: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
