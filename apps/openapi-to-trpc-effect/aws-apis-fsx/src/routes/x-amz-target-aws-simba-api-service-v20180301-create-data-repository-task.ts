import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataRepositoryTaskRequestSchema,
  CreateDataRepositoryTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTask: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataRepositoryTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDataRepositoryTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
