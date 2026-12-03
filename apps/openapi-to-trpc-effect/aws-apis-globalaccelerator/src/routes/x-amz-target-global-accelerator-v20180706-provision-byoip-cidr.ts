import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProvisionByoipCidrRequestSchema, ProvisionByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr: t.procedure
    .input(Schema.toStandardSchemaV1(ProvisionByoipCidrRequestSchema))
    .output(Schema.toStandardSchemaV1(ProvisionByoipCidrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
