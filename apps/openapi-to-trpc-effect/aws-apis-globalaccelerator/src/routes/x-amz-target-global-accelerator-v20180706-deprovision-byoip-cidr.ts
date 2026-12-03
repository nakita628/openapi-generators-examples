import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeprovisionByoipCidrRequestSchema,
  DeprovisionByoipCidrResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr: t.procedure
    .input(Schema.toStandardSchemaV1(DeprovisionByoipCidrRequestSchema))
    .output(Schema.toStandardSchemaV1(DeprovisionByoipCidrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
