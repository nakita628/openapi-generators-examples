import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetImpersonationRoleEffectRequestSchema,
  GetImpersonationRoleEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetImpersonationRoleEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetImpersonationRoleEffect: t.procedure
    .input(Schema.toStandardSchemaV1(GetImpersonationRoleEffectRequestSchema))
    .output(Schema.toStandardSchemaV1(GetImpersonationRoleEffectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
