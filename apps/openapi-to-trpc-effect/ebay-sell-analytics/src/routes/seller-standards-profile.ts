import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

const t = initTRPC.create()

export const sellerStandardsProfileRouter = t.router({
  getSellerStandardsProfile: t.procedure
    .output(Schema.toStandardSchemaV1(FindSellerStandardsProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerStandardsProfileProgramCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cycle: Schema.String, program: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(StandardsProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
