import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateMemberToGroupRequestSchema,
  AssociateMemberToGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssociateMemberToGroupRouter = t.router({
  postXAmzTargetWorkMailServiceAssociateMemberToGroup: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateMemberToGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateMemberToGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
