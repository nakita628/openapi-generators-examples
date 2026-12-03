import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTestGridProjectRequestSchema, GetTestGridProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetTestGridProject: t.procedure
    .input(Schema.toStandardSchemaV1(GetTestGridProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTestGridProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
