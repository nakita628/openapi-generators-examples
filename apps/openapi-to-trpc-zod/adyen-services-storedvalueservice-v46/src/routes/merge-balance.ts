import { initTRPC, TRPCError } from '@trpc/server'
import {
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mergeBalanceRouter = t.router({
  postMergeBalance: t.procedure
    .input(StoredValueBalanceMergeRequestSchema)
    .output(StoredValueBalanceMergeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
