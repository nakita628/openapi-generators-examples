import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTeamMembersRequestSchema, ListTeamMembersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListTeamMembersRouter = t.router({
  postXAmzTargetCodeStar20170419ListTeamMembers: t.procedure
    .input(Schema.toStandardSchemaV1(ListTeamMembersRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTeamMembersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
