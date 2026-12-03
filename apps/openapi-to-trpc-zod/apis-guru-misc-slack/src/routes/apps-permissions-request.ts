import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsRequestRouter = t.router({
  getAppsPermissionsRequest: t.procedure
    .input(z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string() }))
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({
          description: 'Schema for successful response from apps.permissions.request method',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
