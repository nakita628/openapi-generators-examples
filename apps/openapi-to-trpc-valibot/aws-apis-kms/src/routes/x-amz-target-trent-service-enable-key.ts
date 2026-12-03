import { initTRPC, TRPCError } from '@trpc/server'
import { EnableKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEnableKeyRouter = t.router({
  postXAmzTargetTrentServiceEnableKey: t.procedure.input(EnableKeyRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
