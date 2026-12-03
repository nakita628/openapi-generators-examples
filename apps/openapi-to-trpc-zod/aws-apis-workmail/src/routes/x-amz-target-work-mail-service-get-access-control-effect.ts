import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAccessControlEffectRequestSchema,
  GetAccessControlEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetAccessControlEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetAccessControlEffect: t.procedure
    .input(GetAccessControlEffectRequestSchema)
    .output(GetAccessControlEffectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
