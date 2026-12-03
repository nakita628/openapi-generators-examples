import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCompilationJobRequestSchema,
  CreateCompilationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateCompilationJobRouter = t.router({
  postXAmzTargetSageMakerCreateCompilationJob: t.procedure
    .input(CreateCompilationJobRequestSchema)
    .output(CreateCompilationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
