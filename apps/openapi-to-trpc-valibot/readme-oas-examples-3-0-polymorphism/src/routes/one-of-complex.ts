import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oneOfComplexRouter = t.router({
  postOneOfComplex: t.procedure
    .input(
      v.union([
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          registration: v.optional(
            v.object({
              permit_number: v.string(),
              registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
              email: v.string(),
              full_name: v.string(),
              identification_number: v.string(),
            }),
          ),
          exemption: v.optional(
            v.object({
              reason: v.picklist([
                'LISTING_TYPE_NOT_INCLUDED',
                'LISTING_NOT_TOURIST_ACCOMMODATION',
              ]),
              registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
              email: v.string(),
              full_name: v.string(),
              identification_number: v.string(),
            }),
          ),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          registration: v.optional(
            v.object({
              permit_number: v.string(),
              expiration_date: v.string(),
              full_name: v.string(),
              email: v.string(),
              listing_address: v.string(),
              attestation_existing_registration: v.boolean(),
            }),
          ),
          exemption: v.optional(
            v.object({
              exemption_reason: v.literal('hotel_motel'),
              full_name: v.string(),
              email: v.string(),
              attestation_exemption_claim: v.boolean(),
            }),
          ),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          registration: v.optional(
            v.object({
              permit_number: v.string(),
              email: v.string(),
              full_name: v.string(),
              listing_address: v.string(),
              attestation: v.boolean(),
            }),
          ),
          exemption: v.optional(
            v.object({
              exemption_reason: v.picklist([
                'hotel_motel',
                'bed_breakfast_lodging',
                'institutional_business',
                'hospitals',
              ]),
              listing_address: v.string(),
              attestation: v.boolean(),
            }),
          ),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          registration: v.optional(
            v.object({
              permit_number: v.string(),
              registration_ownership: v.string(),
              email: v.string(),
              full_name: v.string(),
              identification_number: v.string(),
            }),
          ),
          exemption: v.optional(
            v.object({
              reason: v.picklist([
                'listing_not_full_building',
                'listing_is_shared_room',
                'other_exemption_reason',
              ]),
              registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
              email: v.string(),
              full_name: v.string(),
              identification_number: v.string(),
            }),
          ),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          registration: v.object({ permit_number: v.string() }),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          affiliation: v.object({
            attestation_entrepreneur: v.boolean(),
            listing_address: v.string(),
          }),
        }),
        v.object({
          listing_id: v.pipe(v.number(), v.integer()),
          regulatory_body: v.string(),
          categorization: v.object({
            listing_type: v.picklist([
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
            data_reporting_status: v.optional(
              v.picklist(['private_activity', 'business_activity']),
            ),
            data_reporting_bbr: v.optional(v.string()),
            attestation: v.optional(v.boolean()),
            attestation_conditional: v.optional(v.boolean()),
          }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
