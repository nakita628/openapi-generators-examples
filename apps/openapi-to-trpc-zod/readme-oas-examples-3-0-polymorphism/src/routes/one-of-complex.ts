import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oneOfComplexRouter = t.router({
  postOneOfComplex: t.procedure
    .input(
      z.xor([
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          registration: z
            .object({
              permit_number: z.string(),
              registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
              email: z.string(),
              full_name: z.string(),
              identification_number: z.string(),
            })
            .exactOptional(),
          exemption: z
            .object({
              reason: z.enum(['LISTING_TYPE_NOT_INCLUDED', 'LISTING_NOT_TOURIST_ACCOMMODATION']),
              registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
              email: z.string(),
              full_name: z.string(),
              identification_number: z.string(),
            })
            .exactOptional(),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          registration: z
            .object({
              permit_number: z.string(),
              expiration_date: z.string(),
              full_name: z.string(),
              email: z.string(),
              listing_address: z.string(),
              attestation_existing_registration: z.boolean(),
            })
            .exactOptional(),
          exemption: z
            .object({
              exemption_reason: z.literal('hotel_motel'),
              full_name: z.string(),
              email: z.string(),
              attestation_exemption_claim: z.boolean(),
            })
            .exactOptional(),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          registration: z
            .object({
              permit_number: z.string(),
              email: z.string(),
              full_name: z.string(),
              listing_address: z.string(),
              attestation: z.boolean(),
            })
            .exactOptional(),
          exemption: z
            .object({
              exemption_reason: z.enum([
                'hotel_motel',
                'bed_breakfast_lodging',
                'institutional_business',
                'hospitals',
              ]),
              listing_address: z.string(),
              attestation: z.boolean(),
            })
            .exactOptional(),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          registration: z
            .object({
              permit_number: z.string(),
              registration_ownership: z.string(),
              email: z.string(),
              full_name: z.string(),
              identification_number: z.string(),
            })
            .exactOptional(),
          exemption: z
            .object({
              reason: z.enum([
                'listing_not_full_building',
                'listing_is_shared_room',
                'other_exemption_reason',
              ]),
              registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
              email: z.string(),
              full_name: z.string(),
              identification_number: z.string(),
            })
            .exactOptional(),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          registration: z.object({ permit_number: z.string() }),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          affiliation: z.object({
            attestation_entrepreneur: z.boolean(),
            listing_address: z.string(),
          }),
        }),
        z.object({
          listing_id: z.int(),
          regulatory_body: z.string(),
          categorization: z.object({
            listing_type: z.enum([
              'primary_residence',
              'houseboat',
              'tent',
              'tree_house',
              'hotel_or_hostel',
              'serviced_apartment',
              'trailer',
              'mobile_home',
              'summer_house',
            ]),
            data_reporting_status: z
              .enum(['private_activity', 'business_activity'])
              .exactOptional(),
            data_reporting_bbr: z.string().exactOptional(),
            attestation: z.boolean().exactOptional(),
            attestation_conditional: z.boolean().exactOptional(),
          }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
