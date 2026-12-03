import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTaskRequestSchema, DeleteTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteTaskRouter = t.router({
  postXAmzTargetFmrsServiceDeleteTask: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
