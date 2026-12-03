import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRunRequestSchema, GetRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRunResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
