import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

const t = initTRPC.create()

export const advertisingEligibilityRouter = t.router({
  getAdvertisingEligibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ program_types: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SellerEligibilityMultiProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
