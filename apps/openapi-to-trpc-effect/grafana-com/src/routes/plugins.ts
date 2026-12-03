import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormattedApiPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String, version: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiPluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
