import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateDRTRoleRequestSchema, DisassociateDRTRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateDRTRoleRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateDRTRole: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateDRTRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateDRTRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
