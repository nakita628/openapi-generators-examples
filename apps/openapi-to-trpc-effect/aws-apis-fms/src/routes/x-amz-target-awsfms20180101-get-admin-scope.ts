import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAdminScopeRequestSchema, GetAdminScopeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAdminScopeRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAdminScope: t.procedure
    .input(Schema.toStandardSchemaV1(GetAdminScopeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAdminScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
