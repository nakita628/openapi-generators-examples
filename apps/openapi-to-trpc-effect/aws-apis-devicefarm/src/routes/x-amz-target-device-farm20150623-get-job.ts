import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobRequestSchema, GetJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetJobRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
