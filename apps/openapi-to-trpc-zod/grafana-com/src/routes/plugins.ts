import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormattedApiPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsSlug: t.procedure
    .input(z.object({ slug: z.string(), version: z.string().exactOptional() }))
    .output(FormattedApiPluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
