import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTaskRequestSchema, CreateTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateTaskRouter = t.router({
  postXAmzTargetFmrsServiceCreateTask: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
