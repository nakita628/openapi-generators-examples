import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOfferingTransactionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingTransactions: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListOfferingTransactionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
