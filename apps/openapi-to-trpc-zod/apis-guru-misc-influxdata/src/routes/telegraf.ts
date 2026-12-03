import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TelegrafPluginsSchema } from '../components'

const t = initTRPC.create()

export const telegrafRouter = t.router({
  getTelegrafPlugins: t.procedure
    .input(z.object({ type: z.string().exactOptional() }))
    .output(TelegrafPluginsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
