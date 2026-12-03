import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormattedApiPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsSlug: t.procedure
    .input(v.object({ slug: v.string(), version: v.optional(v.string()) }))
    .output(FormattedApiPluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
