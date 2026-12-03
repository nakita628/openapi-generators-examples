import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDataRepositoryAssociationRequestSchema,
  UpdateDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDataRepositoryAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDataRepositoryAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
