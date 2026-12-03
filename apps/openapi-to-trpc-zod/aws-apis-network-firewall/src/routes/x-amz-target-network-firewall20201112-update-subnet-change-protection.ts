import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSubnetChangeProtectionRequestSchema,
  UpdateSubnetChangeProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection: t.procedure
    .input(UpdateSubnetChangeProtectionRequestSchema)
    .output(UpdateSubnetChangeProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
