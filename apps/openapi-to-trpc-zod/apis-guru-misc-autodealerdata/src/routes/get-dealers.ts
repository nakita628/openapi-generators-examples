import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersRouter = t.router({
  getGetDealers: t.procedure
    .input(z.object({ jwt: z.string(), zipCode: z.int() }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
