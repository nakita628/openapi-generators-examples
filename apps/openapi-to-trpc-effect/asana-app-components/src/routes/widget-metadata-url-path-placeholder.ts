import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WidgetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const widgetMetadataUrlPathPlaceholderRouter = t.router({
  getWidgetMetadataUrlPathPlaceholder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_url: Schema.String,
          workspace: Schema.String,
          task: Schema.String,
          user: Schema.String,
          attachment: Schema.String,
          expires_at: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WidgetMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
