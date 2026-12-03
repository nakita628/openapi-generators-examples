import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTeamMemberRequestSchema, UpdateTeamMemberResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateTeamMember: t.procedure
    .input(UpdateTeamMemberRequestSchema)
    .output(UpdateTeamMemberResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
