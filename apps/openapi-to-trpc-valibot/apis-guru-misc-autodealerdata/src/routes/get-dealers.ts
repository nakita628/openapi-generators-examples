import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersRouter = t.router({
  getGetDealers: t.procedure
    .input(v.object({ jwt: v.string(), zipCode: v.pipe(v.number(), v.integer()) }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
