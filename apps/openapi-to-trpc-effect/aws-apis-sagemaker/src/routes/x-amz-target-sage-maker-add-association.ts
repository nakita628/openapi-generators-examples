import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddAssociationRequestSchema, AddAssociationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerAddAssociationRouter = t.router({
  postXAmzTargetSageMakerAddAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(AddAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(AddAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
