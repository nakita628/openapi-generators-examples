import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateParameterGroupRequestSchema,
  CreateParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3CreateParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3CreateParameterGroup: t.procedure
    .input(CreateParameterGroupRequestSchema)
    .output(CreateParameterGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
