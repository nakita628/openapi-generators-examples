import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(GetNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNetworkProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
