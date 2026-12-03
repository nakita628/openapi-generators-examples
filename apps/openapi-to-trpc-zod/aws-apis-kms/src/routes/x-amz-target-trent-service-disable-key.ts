import { initTRPC, TRPCError } from '@trpc/server'
import { DisableKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisableKeyRouter = t.router({
  postXAmzTargetTrentServiceDisableKey: t.procedure.input(DisableKeyRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
