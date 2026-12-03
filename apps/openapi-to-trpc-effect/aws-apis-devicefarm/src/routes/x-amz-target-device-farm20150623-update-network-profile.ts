import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateNetworkProfileRequestSchema, UpdateNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateNetworkProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
