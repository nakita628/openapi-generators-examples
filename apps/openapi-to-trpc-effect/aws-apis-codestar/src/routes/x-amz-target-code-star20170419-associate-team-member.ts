import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateTeamMemberRequestSchema, AssociateTeamMemberResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419AssociateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419AssociateTeamMember: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateTeamMemberRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateTeamMemberResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
