import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterCrossAccountAccessRoleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceRegisterCrossAccountAccessRoleRouter = t.router({
  postXAmzTargetInspectorServiceRegisterCrossAccountAccessRole: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterCrossAccountAccessRoleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
