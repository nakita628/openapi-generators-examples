import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateSkillGroupWithRoomRequestSchema,
  AssociateSkillGroupWithRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSkillGroupWithRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateSkillGroupWithRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
