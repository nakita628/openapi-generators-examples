import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSMBSettingsInputSchema, DescribeSMBSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSMBSettingsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSMBSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSMBSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeSMBSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
