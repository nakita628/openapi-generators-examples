import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateTeamMemberRequestSchema,
  DisassociateTeamMemberResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DisassociateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419DisassociateTeamMember: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateTeamMemberRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateTeamMemberResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
