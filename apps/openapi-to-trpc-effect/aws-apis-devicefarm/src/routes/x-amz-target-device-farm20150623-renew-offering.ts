import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RenewOfferingRequestSchema, RenewOfferingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623RenewOfferingRouter = t.router({
  postXAmzTargetDeviceFarm20150623RenewOffering: t.procedure
    .input(Schema.toStandardSchemaV1(RenewOfferingRequestSchema))
    .output(Schema.toStandardSchemaV1(RenewOfferingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
