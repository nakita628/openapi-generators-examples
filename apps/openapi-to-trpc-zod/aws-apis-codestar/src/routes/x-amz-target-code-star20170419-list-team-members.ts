import { initTRPC, TRPCError } from '@trpc/server'
import { ListTeamMembersRequestSchema, ListTeamMembersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListTeamMembersRouter = t.router({
  postXAmzTargetCodeStar20170419ListTeamMembers: t.procedure
    .input(ListTeamMembersRequestSchema)
    .output(ListTeamMembersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
