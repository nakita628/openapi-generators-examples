import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataRepositoryTaskRequestSchema,
  CreateDataRepositoryTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTask: t.procedure
    .input(CreateDataRepositoryTaskRequestSchema)
    .output(CreateDataRepositoryTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
