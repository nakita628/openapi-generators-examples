import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTeamMemberRequestSchema, UpdateTeamMemberResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateTeamMemberRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateTeamMember: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTeamMemberRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTeamMemberResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
