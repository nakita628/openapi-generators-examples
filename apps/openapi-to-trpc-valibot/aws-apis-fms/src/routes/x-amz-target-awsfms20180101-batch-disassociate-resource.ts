import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDisassociateResourceRequestSchema,
  BatchDisassociateResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101BatchDisassociateResourceRouter = t.router({
  postXAmzTargetAWSFMS20180101BatchDisassociateResource: t.procedure
    .input(BatchDisassociateResourceRequestSchema)
    .output(BatchDisassociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
