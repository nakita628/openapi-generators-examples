import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListInstanceProfilesRequestSchema, ListInstanceProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListInstanceProfilesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListInstanceProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(ListInstanceProfilesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListInstanceProfilesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
