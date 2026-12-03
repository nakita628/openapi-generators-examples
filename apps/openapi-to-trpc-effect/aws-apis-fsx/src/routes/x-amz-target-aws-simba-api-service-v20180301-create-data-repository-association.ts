import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataRepositoryAssociationRequestSchema,
  CreateDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataRepositoryAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDataRepositoryAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
