import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopRunRequestSchema, StopRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopRun: t.procedure
    .input(Schema.toStandardSchemaV1(StopRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StopRunResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
