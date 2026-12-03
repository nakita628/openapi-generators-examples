import { initTRPC, TRPCError } from '@trpc/server'
import { DisableRequestSchema, DisableResultSchema } from '../components'

const t = initTRPC.create()

export const disableRouter = t.router({
  postDisable: t.procedure
    .input(DisableRequestSchema)
    .output(DisableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
