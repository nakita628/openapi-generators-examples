import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WithdrawByoipCidrRequestSchema, WithdrawByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr: t.procedure
    .input(Schema.toStandardSchemaV1(WithdrawByoipCidrRequestSchema))
    .output(Schema.toStandardSchemaV1(WithdrawByoipCidrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
