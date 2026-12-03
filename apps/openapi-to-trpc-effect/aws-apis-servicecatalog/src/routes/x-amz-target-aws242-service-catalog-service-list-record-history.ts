import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRecordHistoryInputSchema, ListRecordHistoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListRecordHistoryRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory: t.procedure
    .input(Schema.toStandardSchemaV1(ListRecordHistoryInputSchema))
    .output(Schema.toStandardSchemaV1(ListRecordHistoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
