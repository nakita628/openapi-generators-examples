import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByIDRouter = t.router({
  getGetDealersByID: t.procedure
    .input(z.object({ jwt: z.string(), dealerID: z.int() }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
