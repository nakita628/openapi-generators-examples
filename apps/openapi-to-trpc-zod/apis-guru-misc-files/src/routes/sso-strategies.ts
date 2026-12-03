import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SsoStrategyEntitySchema } from '../components'

const t = initTRPC.create()

export const ssoStrategiesRouter = t.router({
  getSsoStrategies: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(SsoStrategyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoStrategiesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(SsoStrategyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoStrategiesIdSync: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
