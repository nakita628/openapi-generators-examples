import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetIpAddressTypeRequestSchema, SetIpAddressTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SetIpAddressTypeRouter = t.router({
  postXAmzTargetLightsail20161128SetIpAddressType: t.procedure
    .input(Schema.toStandardSchemaV1(SetIpAddressTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(SetIpAddressTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
