import { initTRPC, TRPCError } from '@trpc/server'
import {
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkBalanceRouter = t.router({
  postCheckBalance: t.procedure
    .input(StoredValueBalanceCheckRequestSchema)
    .output(StoredValueBalanceCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
