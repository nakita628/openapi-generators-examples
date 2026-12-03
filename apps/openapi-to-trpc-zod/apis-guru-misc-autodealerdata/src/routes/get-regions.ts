import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegionRespSchema } from '../components'

const t = initTRPC.create()

export const getRegionsRouter = t.router({
  getGetRegions: t.procedure
    .input(z.object({ jwt: z.string() }))
    .output(RegionRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
