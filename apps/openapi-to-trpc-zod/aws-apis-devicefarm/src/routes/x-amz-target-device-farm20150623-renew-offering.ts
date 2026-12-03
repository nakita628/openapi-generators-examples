import { initTRPC, TRPCError } from '@trpc/server'
import { RenewOfferingRequestSchema, RenewOfferingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623RenewOfferingRouter = t.router({
  postXAmzTargetDeviceFarm20150623RenewOffering: t.procedure
    .input(RenewOfferingRequestSchema)
    .output(RenewOfferingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
