import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSubnetChangeProtectionRequestSchema,
  UpdateSubnetChangeProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSubnetChangeProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSubnetChangeProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
