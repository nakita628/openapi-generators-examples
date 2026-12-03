import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServerConfigSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .output(z.object({ data: ServerConfigSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
