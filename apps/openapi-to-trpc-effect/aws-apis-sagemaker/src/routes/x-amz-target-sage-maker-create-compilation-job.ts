import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCompilationJobRequestSchema,
  CreateCompilationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateCompilationJobRouter = t.router({
  postXAmzTargetSageMakerCreateCompilationJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCompilationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCompilationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
