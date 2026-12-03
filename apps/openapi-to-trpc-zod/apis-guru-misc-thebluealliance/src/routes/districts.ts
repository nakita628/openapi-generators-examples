import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DistrictListSchema } from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistrictsYear: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(DistrictListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
