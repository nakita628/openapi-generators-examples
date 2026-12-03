import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServerConfigSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(v.partial(v.object({ data: ServerConfigSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
