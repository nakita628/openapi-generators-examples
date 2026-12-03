import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const rateTableRouter = t.router({
  getRateTable: t.procedure
    .input(v.partial(v.object({ country_code: v.string() })))
    .output(RateTableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
