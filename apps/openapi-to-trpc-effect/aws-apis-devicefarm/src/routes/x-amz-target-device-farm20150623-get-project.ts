import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetProjectRequestSchema, GetProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetProject: t.procedure
    .input(Schema.toStandardSchemaV1(GetProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(GetProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
