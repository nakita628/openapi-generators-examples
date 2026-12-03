import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSubnetGroupRequestSchema, UpdateSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3UpdateSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3UpdateSubnetGroup: t.procedure
    .input(UpdateSubnetGroupRequestSchema)
    .output(UpdateSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
