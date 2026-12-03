import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WidgetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const widgetMetadataUrlPathPlaceholderRouter = t.router({
  getWidgetMetadataUrlPathPlaceholder: t.procedure
    .input(
      v.object({
        resource_url: v.string(),
        workspace: v.string(),
        task: v.string(),
        user: v.string(),
        attachment: v.string(),
        expires_at: v.string(),
      }),
    )
    .output(WidgetMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
