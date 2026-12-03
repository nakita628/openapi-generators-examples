import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceProfileRequestSchema, GetInstanceProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetInstanceProfile: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
