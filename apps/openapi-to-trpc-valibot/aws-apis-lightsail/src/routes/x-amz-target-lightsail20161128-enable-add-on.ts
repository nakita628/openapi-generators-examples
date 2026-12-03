import { initTRPC, TRPCError } from '@trpc/server'
import { EnableAddOnRequestSchema, EnableAddOnResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128EnableAddOnRouter = t.router({
  postXAmzTargetLightsail20161128EnableAddOn: t.procedure
    .input(EnableAddOnRequestSchema)
    .output(EnableAddOnResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
