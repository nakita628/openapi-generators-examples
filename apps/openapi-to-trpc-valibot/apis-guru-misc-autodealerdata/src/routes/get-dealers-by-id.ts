import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByIDRouter = t.router({
  getGetDealersByID: t.procedure
    .input(v.object({ jwt: v.string(), dealerID: v.pipe(v.number(), v.integer()) }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
