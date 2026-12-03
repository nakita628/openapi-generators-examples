import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetImpersonationRoleEffectRequestSchema,
  GetImpersonationRoleEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetImpersonationRoleEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetImpersonationRoleEffect: t.procedure
    .input(GetImpersonationRoleEffectRequestSchema)
    .output(GetImpersonationRoleEffectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
