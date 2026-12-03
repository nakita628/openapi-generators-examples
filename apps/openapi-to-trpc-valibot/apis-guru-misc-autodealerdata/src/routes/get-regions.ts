import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegionRespSchema } from '../components'

const t = initTRPC.create()

export const getRegionsRouter = t.router({
  getGetRegions: t.procedure
    .input(v.object({ jwt: v.string() }))
    .output(RegionRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
