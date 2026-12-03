import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdvertiseByoipCidrRequestSchema, AdvertiseByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr: t.procedure
    .input(Schema.toStandardSchemaV1(AdvertiseByoipCidrRequestSchema))
    .output(Schema.toStandardSchemaV1(AdvertiseByoipCidrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
