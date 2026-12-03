import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAssociationRequestSchema, CreateAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateAssociationRouter = t.router({
  postXAmzTargetAmazonSSMCreateAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
