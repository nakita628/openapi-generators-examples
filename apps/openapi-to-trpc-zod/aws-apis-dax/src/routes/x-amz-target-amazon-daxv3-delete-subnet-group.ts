import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSubnetGroupRequestSchema, DeleteSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DeleteSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3DeleteSubnetGroup: t.procedure
    .input(DeleteSubnetGroupRequestSchema)
    .output(DeleteSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
