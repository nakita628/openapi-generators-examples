import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAssociationRequestSchema, DeleteAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteAssociationRouter = t.router({
  postXAmzTargetAmazonSSMDeleteAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
