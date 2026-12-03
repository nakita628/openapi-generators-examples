import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrationsGrafanaStatus: t.procedure.output(GrafanaStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsGrafanaFolders: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GrafanaFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsGrafanaDashboardsUid: t.procedure
    .input(z.object({ uid: z.string() }))
    .output(GrafanaDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
