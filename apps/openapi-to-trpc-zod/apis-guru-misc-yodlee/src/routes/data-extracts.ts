import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataExtractsEventResponseSchema, DataExtractsUserDataResponseSchema } from '../components'

const t = initTRPC.create()

export const dataExtractsRouter = t.router({
  getDataExtractsEvents: t.procedure
    .input(z.object({ eventName: z.string(), fromDate: z.string(), toDate: z.string() }))
    .output(DataExtractsEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataExtractsUserData: t.procedure
    .input(z.object({ fromDate: z.string(), loginName: z.string(), toDate: z.string() }))
    .output(DataExtractsUserDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
