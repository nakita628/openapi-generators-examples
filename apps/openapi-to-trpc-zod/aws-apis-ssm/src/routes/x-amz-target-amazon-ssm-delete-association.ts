import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAssociationRequestSchema, DeleteAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteAssociationRouter = t.router({
  postXAmzTargetAmazonSSMDeleteAssociation: t.procedure
    .input(DeleteAssociationRequestSchema)
    .output(DeleteAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
