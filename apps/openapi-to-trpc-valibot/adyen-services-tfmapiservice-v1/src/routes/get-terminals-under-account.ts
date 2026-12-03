import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getTerminalsUnderAccountRouter = t.router({
  postGetTerminalsUnderAccount: t.procedure
    .input(GetTerminalsUnderAccountRequestSchema)
    .output(GetTerminalsUnderAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
