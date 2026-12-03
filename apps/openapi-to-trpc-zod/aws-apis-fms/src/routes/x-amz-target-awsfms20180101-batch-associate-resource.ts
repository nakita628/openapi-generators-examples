import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchAssociateResourceRequestSchema,
  BatchAssociateResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101BatchAssociateResourceRouter = t.router({
  postXAmzTargetAWSFMS20180101BatchAssociateResource: t.procedure
    .input(BatchAssociateResourceRequestSchema)
    .output(BatchAssociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
