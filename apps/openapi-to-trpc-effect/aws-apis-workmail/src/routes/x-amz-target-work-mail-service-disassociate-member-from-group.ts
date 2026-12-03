import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateMemberFromGroupRequestSchema,
  DisassociateMemberFromGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDisassociateMemberFromGroupRouter = t.router({
  postXAmzTargetWorkMailServiceDisassociateMemberFromGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateMemberFromGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateMemberFromGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
