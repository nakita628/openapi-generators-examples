import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopJobRequestSchema, StopJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopJobRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
