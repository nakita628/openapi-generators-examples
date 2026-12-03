import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsResourcesListRouter = t.router({
  getAppsPermissionsResourcesList: t.procedure
    .input(
      z.object({
        token: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
