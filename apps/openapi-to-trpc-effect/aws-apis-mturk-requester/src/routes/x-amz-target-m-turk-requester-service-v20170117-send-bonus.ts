import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendBonusRequestSchema, SendBonusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117SendBonusRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117SendBonus: t.procedure
    .input(Schema.toStandardSchemaV1(SendBonusRequestSchema))
    .output(Schema.toStandardSchemaV1(SendBonusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
