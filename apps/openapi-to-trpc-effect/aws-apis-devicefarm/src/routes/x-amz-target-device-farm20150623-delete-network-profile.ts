import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNetworkProfileRequestSchema, DeleteNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteNetworkProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
