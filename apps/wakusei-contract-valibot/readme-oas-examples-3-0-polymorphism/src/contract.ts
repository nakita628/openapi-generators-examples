import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.union([
        v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
        v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
      ]),
    ),
  postAnythingAllOfObject: oc
    .route({
      method: 'POST',
      path: '/anything/all-of-object',
      summary: 'allOf with listed objects',
    })
    .input(
      v.intersect([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
  postAnythingAnyOfObject: oc
    .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
    .input(
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
  postAnythingAnyOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
    .input(v.union([v.string(), v.pipe(v.number(), v.integer())])),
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
    .input(v.partial(v.object({ event: v.union([v.string(), v.string()]) }))),
  postAnythingOneOfObject: oc
    .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
    .input(
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
  postAnythingOneOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
    .input(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  postAnythingOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/one-of-object-ref',
      summary: 'oneOf object with $ref pointers',
    })
    .input(v.union([Object1Schema, Object2Schema])),
  postOneOfComplex: oc
    .route({
      method: 'POST',
      path: '/one-of-complex',
      summary: 'oneOf object with a complex schema',
    })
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
    ),
  postAnythingNestedOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/nested-one-of-object-ref',
      summary: 'nested oneOf object with $ref pointers',
    })
    .input(v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) }))),
  postAnythingNestedOneOfRef: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
    .input(v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) }))),
  postAnythingNestedOneOfObjectWithNestedOneOf: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
    .input(
      v.partial(
        v.strictObject({
          config: v.union([
            Object1Schema,
            Object2Schema,
            v.union([
              v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
              v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
            ]),
          ]),
        }),
      ),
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
      v.partial(
        v.object({
          event: v.union([
            v.pipe(v.any(), v.description('oneof one')),
            v.pipe(v.any(), v.description('oneof two')),
          ]),
        }),
      ),
    ),
}
