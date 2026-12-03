import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDataRepositoryAssociationRequestSchema,
  DeleteDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataRepositoryAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDataRepositoryAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
