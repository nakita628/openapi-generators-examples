import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateDRTRoleRequestSchema, AssociateDRTRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateDRTRoleRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateDRTRole: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDRTRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDRTRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
