import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateParameterGroupRequestSchema,
  UpdateParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3UpdateParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3UpdateParameterGroup: t.procedure
    .input(UpdateParameterGroupRequestSchema)
    .output(UpdateParameterGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
