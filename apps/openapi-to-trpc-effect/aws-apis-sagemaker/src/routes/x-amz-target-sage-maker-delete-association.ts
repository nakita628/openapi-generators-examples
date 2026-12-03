import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAssociationRequestSchema, DeleteAssociationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAssociationRouter = t.router({
  postXAmzTargetSageMakerDeleteAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
