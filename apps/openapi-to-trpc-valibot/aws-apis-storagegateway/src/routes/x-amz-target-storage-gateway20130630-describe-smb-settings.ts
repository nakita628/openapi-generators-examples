import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSMBSettingsInputSchema, DescribeSMBSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSMBSettingsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSMBSettings: t.procedure
    .input(DescribeSMBSettingsInputSchema)
    .output(DescribeSMBSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
