import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteParameterGroupRequestSchema,
  DeleteParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DeleteParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3DeleteParameterGroup: t.procedure
    .input(DeleteParameterGroupRequestSchema)
    .output(DeleteParameterGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
