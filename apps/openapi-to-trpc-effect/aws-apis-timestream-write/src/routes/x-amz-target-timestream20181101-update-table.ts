import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101UpdateTableRouter = t.router({
  postXAmzTargetTimestream20181101UpdateTable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTableRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
