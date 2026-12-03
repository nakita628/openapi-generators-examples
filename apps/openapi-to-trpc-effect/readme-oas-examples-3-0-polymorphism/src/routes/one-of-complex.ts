import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oneOfComplexRouter = t.router({
  postOneOfComplex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            registration: Schema.optionalKey(
              Schema.Struct({
                permit_number: Schema.String,
                registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
                email: Schema.String,
                full_name: Schema.String,
                identification_number: Schema.String,
              }),
            ),
            exemption: Schema.optionalKey(
              Schema.Struct({
                reason: Schema.Literals([
                  'LISTING_TYPE_NOT_INCLUDED',
                  'LISTING_NOT_TOURIST_ACCOMMODATION',
                ]),
                registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
                email: Schema.String,
                full_name: Schema.String,
                identification_number: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            registration: Schema.optionalKey(
              Schema.Struct({
                permit_number: Schema.String,
                expiration_date: Schema.String,
                full_name: Schema.String,
                email: Schema.String,
                listing_address: Schema.String,
                attestation_existing_registration: Schema.Boolean,
              }),
            ),
            exemption: Schema.optionalKey(
              Schema.Struct({
                exemption_reason: Schema.Literal('hotel_motel'),
                full_name: Schema.String,
                email: Schema.String,
                attestation_exemption_claim: Schema.Boolean,
              }),
            ),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            registration: Schema.optionalKey(
              Schema.Struct({
                permit_number: Schema.String,
                email: Schema.String,
                full_name: Schema.String,
                listing_address: Schema.String,
                attestation: Schema.Boolean,
              }),
            ),
            exemption: Schema.optionalKey(
              Schema.Struct({
                exemption_reason: Schema.Literals([
                  'hotel_motel',
                  'bed_breakfast_lodging',
                  'institutional_business',
                  'hospitals',
                ]),
                listing_address: Schema.String,
                attestation: Schema.Boolean,
              }),
            ),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            registration: Schema.optionalKey(
              Schema.Struct({
                permit_number: Schema.String,
                registration_ownership: Schema.String,
                email: Schema.String,
                full_name: Schema.String,
                identification_number: Schema.String,
              }),
            ),
            exemption: Schema.optionalKey(
              Schema.Struct({
                reason: Schema.Literals([
                  'listing_not_full_building',
                  'listing_is_shared_room',
                  'other_exemption_reason',
                ]),
                registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
                email: Schema.String,
                full_name: Schema.String,
                identification_number: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            registration: Schema.Struct({ permit_number: Schema.String }),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            affiliation: Schema.Struct({
              attestation_entrepreneur: Schema.Boolean,
              listing_address: Schema.String,
            }),
          }),
          Schema.Struct({
            listing_id: Schema.Number.check(Schema.isInt()),
            regulatory_body: Schema.String,
            categorization: Schema.Struct({
              listing_type: Schema.Literals([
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
              data_reporting_status: Schema.optionalKey(
                Schema.Literals(['private_activity', 'business_activity']),
              ),
              data_reporting_bbr: Schema.optionalKey(Schema.String),
              attestation: Schema.optionalKey(Schema.Boolean),
              attestation_conditional: Schema.optionalKey(Schema.Boolean),
            }),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
