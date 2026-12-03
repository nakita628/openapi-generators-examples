import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAssociationRequestSchema, CreateAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateAssociationRouter = t.router({
  postXAmzTargetAmazonSSMCreateAssociation: t.procedure
    .input(CreateAssociationRequestSchema)
    .output(CreateAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
