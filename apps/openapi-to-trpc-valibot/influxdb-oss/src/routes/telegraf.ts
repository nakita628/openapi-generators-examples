import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TelegrafPluginsSchema } from '../components'

const t = initTRPC.create()

export const telegrafRouter = t.router({
  getTelegrafPlugins: t.procedure
    .input(v.partial(v.object({ type: v.string() })))
    .output(TelegrafPluginsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
