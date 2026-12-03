import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOfferingTransactionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingTransactions: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListOfferingTransactionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
