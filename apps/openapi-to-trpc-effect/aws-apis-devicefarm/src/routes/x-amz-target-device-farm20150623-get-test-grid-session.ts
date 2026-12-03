import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTestGridSessionRequestSchema, GetTestGridSessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetTestGridSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetTestGridSession: t.procedure
    .input(Schema.toStandardSchemaV1(GetTestGridSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTestGridSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
