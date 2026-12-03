import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateMemberToGroupRequestSchema,
  AssociateMemberToGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssociateMemberToGroupRouter = t.router({
  postXAmzTargetWorkMailServiceAssociateMemberToGroup: t.procedure
    .input(AssociateMemberToGroupRequestSchema)
    .output(AssociateMemberToGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
