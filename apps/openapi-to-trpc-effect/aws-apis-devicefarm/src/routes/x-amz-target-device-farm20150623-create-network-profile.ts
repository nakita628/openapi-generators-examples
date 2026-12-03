import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateNetworkProfileRequestSchema, CreateNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateNetworkProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
