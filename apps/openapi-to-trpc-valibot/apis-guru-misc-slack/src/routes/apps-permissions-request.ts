import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsRequestRouter = t.router({
  getAppsPermissionsRequest: t.procedure
    .input(v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from apps.permissions.request method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
