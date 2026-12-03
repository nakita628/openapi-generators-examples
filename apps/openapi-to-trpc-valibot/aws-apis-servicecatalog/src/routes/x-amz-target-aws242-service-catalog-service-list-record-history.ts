import { initTRPC, TRPCError } from '@trpc/server'
import { ListRecordHistoryInputSchema, ListRecordHistoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListRecordHistoryRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory: t.procedure
    .input(ListRecordHistoryInputSchema)
    .output(ListRecordHistoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
