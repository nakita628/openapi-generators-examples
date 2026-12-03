import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WriteRecordsRequestSchema, WriteRecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101WriteRecordsRouter = t.router({
  postXAmzTargetTimestream20181101WriteRecords: t.procedure
    .input(Schema.toStandardSchemaV1(WriteRecordsRequestSchema))
    .output(Schema.toStandardSchemaV1(WriteRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
