import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateTeamMemberRequestSchema,
  DisassociateTeamMemberResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DisassociateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419DisassociateTeamMember: t.procedure
    .input(DisassociateTeamMemberRequestSchema)
    .output(DisassociateTeamMemberResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
