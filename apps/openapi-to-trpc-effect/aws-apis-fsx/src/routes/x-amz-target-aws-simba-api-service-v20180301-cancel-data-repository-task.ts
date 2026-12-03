import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelDataRepositoryTaskRequestSchema,
  CancelDataRepositoryTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTask: t.procedure
    .input(Schema.toStandardSchemaV1(CancelDataRepositoryTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelDataRepositoryTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
