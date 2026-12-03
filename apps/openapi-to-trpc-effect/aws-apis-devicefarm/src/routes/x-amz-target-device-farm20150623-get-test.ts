import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTestRequestSchema, GetTestResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetTestRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetTest: t.procedure
    .input(Schema.toStandardSchemaV1(GetTestRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
