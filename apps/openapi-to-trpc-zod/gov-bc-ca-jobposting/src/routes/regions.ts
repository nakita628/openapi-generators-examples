import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(z.array(RegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
