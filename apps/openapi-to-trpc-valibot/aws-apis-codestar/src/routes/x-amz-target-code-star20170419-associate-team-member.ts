import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateTeamMemberRequestSchema, AssociateTeamMemberResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419AssociateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419AssociateTeamMember: t.procedure
    .input(AssociateTeamMemberRequestSchema)
    .output(AssociateTeamMemberResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
