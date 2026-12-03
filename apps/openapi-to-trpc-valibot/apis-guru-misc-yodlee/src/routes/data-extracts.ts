import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DataExtractsEventResponseSchema, DataExtractsUserDataResponseSchema } from '../components'

const t = initTRPC.create()

export const dataExtractsRouter = t.router({
  getDataExtractsEvents: t.procedure
    .input(v.object({ eventName: v.string(), fromDate: v.string(), toDate: v.string() }))
    .output(DataExtractsEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataExtractsUserData: t.procedure
    .input(v.object({ fromDate: v.string(), loginName: v.string(), toDate: v.string() }))
    .output(DataExtractsUserDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
