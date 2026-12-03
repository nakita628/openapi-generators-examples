import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListNetworkProfilesRequestSchema, ListNetworkProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListNetworkProfilesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListNetworkProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(ListNetworkProfilesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListNetworkProfilesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
