import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CollectionResponseApiUsageNoPagingSchema,
  PortalInformationResponseSeptember2026Schema,
} from '../components'

const t = initTRPC.create()

export const accountInfoRouter = t.router({
  getAccountInfo202609ApiUsageDailyPrivateApps: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponseApiUsageNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInfo202609Details: t.procedure
    .output(Schema.toStandardSchemaV1(PortalInformationResponseSeptember2026Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
