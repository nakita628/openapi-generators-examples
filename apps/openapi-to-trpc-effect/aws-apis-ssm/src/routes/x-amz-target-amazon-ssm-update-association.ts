import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAssociationRequestSchema, UpdateAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateAssociationRouter = t.router({
  postXAmzTargetAmazonSSMUpdateAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
