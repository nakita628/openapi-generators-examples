import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from './components'

export const contract = {
  patchPets: oc
    .route({
      method: 'PATCH',
      path: '/pets',
      summary: 'oneOf request with a nested allOf',
      successDescription: 'Updated',
    })
    .input(
      type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
        type(DogSchema).and({ pet_type: "'Dog'" }),
      ),
    ),
  postAnythingAllOfObject: oc
    .route({
      method: 'POST',
      path: '/anything/all-of-object',
      summary: 'allOf with listed objects',
    })
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).and(type({ 'c?': 'string', 'd?': 'string' })),
    ),
  postAnythingAnyOfObject: oc
    .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
  postAnythingAnyOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
    .input(type('string | number.integer')),
  postAnyOfWithType: oc
    .route({
      method: 'POST',
      path: '/any-of-with-type',
      summary: 'anyOf With Type',
      description:
        "AnyOf's with a top level type parameter should not render that type outside of their options",
      successStatus: 204,
      successDescription: 'Provides no response body',
    })
    .input(type({ 'event?': 'string | string' })),
  postAnythingOneOfObject: oc
    .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
  postAnythingOneOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
    .input(type('string | number.integer')),
  postAnythingOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/one-of-object-ref',
      summary: 'oneOf object with $ref pointers',
    })
    .input(type(Object1Schema).or(Object2Schema)),
  postOneOfComplex: oc
    .route({
      method: 'POST',
      path: '/one-of-complex',
      summary: 'oneOf object with a complex schema',
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    listing_id: 'number.integer',
                    regulatory_body: 'string',
                    'registration?': type({
                      permit_number: 'string',
                      registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                      email: 'string',
                      full_name: 'string',
                      identification_number: 'string',
                    }),
                    'exemption?': type({
                      reason: "'LISTING_TYPE_NOT_INCLUDED' | 'LISTING_NOT_TOURIST_ACCOMMODATION'",
                      registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                      email: 'string',
                      full_name: 'string',
                      identification_number: 'string',
                    }),
                  }),
                ).or(
                  type({
                    listing_id: 'number.integer',
                    regulatory_body: 'string',
                    'registration?': type({
                      permit_number: 'string',
                      expiration_date: 'string',
                      full_name: 'string',
                      email: 'string',
                      listing_address: 'string',
                      attestation_existing_registration: 'boolean',
                    }),
                    'exemption?': type({
                      exemption_reason: "'hotel_motel'",
                      full_name: 'string',
                      email: 'string',
                      attestation_exemption_claim: 'boolean',
                    }),
                  }),
                ),
              ).or(
                type({
                  listing_id: 'number.integer',
                  regulatory_body: 'string',
                  'registration?': type({
                    permit_number: 'string',
                    email: 'string',
                    full_name: 'string',
                    listing_address: 'string',
                    attestation: 'boolean',
                  }),
                  'exemption?': type({
                    exemption_reason:
                      "'hotel_motel' | 'bed_breakfast_lodging' | 'institutional_business' | 'hospitals'",
                    listing_address: 'string',
                    attestation: 'boolean',
                  }),
                }),
              ),
            ).or(
              type({
                listing_id: 'number.integer',
                regulatory_body: 'string',
                'registration?': type({
                  permit_number: 'string',
                  registration_ownership: 'string',
                  email: 'string',
                  full_name: 'string',
                  identification_number: 'string',
                }),
                'exemption?': type({
                  reason:
                    "'listing_not_full_building' | 'listing_is_shared_room' | 'other_exemption_reason'",
                  registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                  email: 'string',
                  full_name: 'string',
                  identification_number: 'string',
                }),
              }),
            ),
          ).or(
            type({
              listing_id: 'number.integer',
              regulatory_body: 'string',
              registration: type({ permit_number: 'string' }),
            }),
          ),
        ).or(
          type({
            listing_id: 'number.integer',
            regulatory_body: 'string',
            affiliation: type({ attestation_entrepreneur: 'boolean', listing_address: 'string' }),
          }),
        ),
      ).or(
        type({
          listing_id: 'number.integer',
          regulatory_body: 'string',
          categorization: type({
            listing_type:
              "'primary_residence' | 'houseboat' | 'tent' | 'tree_house' | 'hotel_or_hostel' | 'serviced_apartment' | 'trailer' | 'mobile_home' | 'summer_house'",
            'data_reporting_status?': "'private_activity' | 'business_activity'",
            'data_reporting_bbr?': 'string',
            'attestation?': 'boolean',
            'attestation_conditional?': 'boolean',
          }),
        }),
      ),
    ),
  postAnythingNestedOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/nested-one-of-object-ref',
      summary: 'nested oneOf object with $ref pointers',
    })
    .input(type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' })),
  postAnythingNestedOneOfRef: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
    .input(type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' })),
  postAnythingNestedOneOfObjectWithNestedOneOf: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
    .input(
      type({
        'config?': type(type(Object1Schema).or(Object2Schema)).or(
          type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
            type(DogSchema).and({ pet_type: "'Dog'" }),
          ),
        ),
        '+': 'reject',
      }),
    ),
  postOneOfWithType: oc
    .route({
      method: 'POST',
      path: '/one-of-with-type',
      summary: 'One Of With Type',
      description:
        "OneOf's with a top level type parameter should not render that type outside of their options",
      successStatus: 204,
      successDescription: 'Provides no response body',
    })
    .input(
      type({
        'event?': type(type('unknown').describe('oneof one')).or(
          type('unknown').describe('oneof two'),
        ),
      }),
    ),
}
