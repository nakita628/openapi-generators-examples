import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const rateTableRouter = t.router({
  getRateTable: t.procedure
    .input(z.object({ country_code: z.string().exactOptional() }))
    .output(RateTableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
