import { initTRPC, TRPCError } from '@trpc/server'
import { WriteRecordsRequestSchema, WriteRecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101WriteRecordsRouter = t.router({
  postXAmzTargetTimestream20181101WriteRecords: t.procedure
    .input(WriteRecordsRequestSchema)
    .output(WriteRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
