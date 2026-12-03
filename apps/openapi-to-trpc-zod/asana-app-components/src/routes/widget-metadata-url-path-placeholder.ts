import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WidgetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const widgetMetadataUrlPathPlaceholderRouter = t.router({
  getWidgetMetadataUrlPathPlaceholder: t.procedure
    .input(
      z.object({
        resource_url: z.string(),
        workspace: z.string(),
        task: z.string(),
        user: z.string(),
        attachment: z.string(),
        expires_at: z.string(),
      }),
    )
    .output(WidgetMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
