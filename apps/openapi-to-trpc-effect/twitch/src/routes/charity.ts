import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const charityRouter = t.router({
  getCharityCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetCharityCampaignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityDonations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCharityCampaignDonationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
