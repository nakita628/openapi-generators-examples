import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTaskRequestSchema, UpdateTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateTaskRouter = t.router({
  postXAmzTargetFmrsServiceUpdateTask: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
