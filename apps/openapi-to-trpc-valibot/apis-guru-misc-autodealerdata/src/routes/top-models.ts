import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TopModelRespSchema } from '../components'

const t = initTRPC.create()

export const topModelsRouter = t.router({
  getTopModels: t.procedure
    .input(v.object({ jwt: v.string(), regionName: v.optional(v.string(), 'REGION_STATE_CA') }))
    .output(TopModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
