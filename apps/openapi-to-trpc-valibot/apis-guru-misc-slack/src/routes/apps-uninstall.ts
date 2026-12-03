import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsUninstallRouter = t.router({
  getAppsUninstall: t.procedure
    .input(
      v.partial(v.object({ token: v.string(), client_id: v.string(), client_secret: v.string() })),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from apps.uninstall method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
