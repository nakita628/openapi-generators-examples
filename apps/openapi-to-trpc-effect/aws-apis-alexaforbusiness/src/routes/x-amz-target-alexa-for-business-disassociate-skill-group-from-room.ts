import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateSkillGroupFromRoomRequestSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateSkillGroupFromRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateSkillGroupFromRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
