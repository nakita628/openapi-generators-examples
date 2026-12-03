import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAssociationRequestSchema, UpdateAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateAssociationRouter = t.router({
  postXAmzTargetAmazonSSMUpdateAssociation: t.procedure
    .input(UpdateAssociationRequestSchema)
    .output(UpdateAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
