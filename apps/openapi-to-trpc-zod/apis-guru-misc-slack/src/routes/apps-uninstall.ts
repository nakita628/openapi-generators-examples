import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsUninstallRouter = t.router({
  getAppsUninstall: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from apps.uninstall method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
