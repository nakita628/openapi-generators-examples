import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.xor([
        z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
        z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
      ]),
    ),
  postAnythingAllOfObject: oc
    .route({
      method: 'POST',
      path: '/anything/all-of-object',
      summary: 'allOf with listed objects',
    })
    .input(
      z.intersection(
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ),
    ),
  postAnythingAnyOfObject: oc
    .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
    .input(
      z.union([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
  postAnythingAnyOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
    .input(z.union([z.string(), z.int()])),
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
    .input(z.object({ event: z.union([z.string(), z.string()]).exactOptional() })),
  postAnythingOneOfObject: oc
    .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
    .input(
      z.xor([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
  postAnythingOneOfPrimitive: oc
    .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
    .input(z.xor([z.string(), z.int()])),
  postAnythingOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/one-of-object-ref',
      summary: 'oneOf object with $ref pointers',
    })
    .input(z.xor([Object1Schema, Object2Schema])),
  postOneOfComplex: oc
    .route({
      method: 'POST',
      path: '/one-of-complex',
      summary: 'oneOf object with a complex schema',
    })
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
    ),
  postAnythingNestedOneOfObjectRef: oc
    .route({
      method: 'POST',
      path: '/anything/nested-one-of-object-ref',
      summary: 'nested oneOf object with $ref pointers',
    })
    .input(z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() })),
  postAnythingNestedOneOfRef: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
    .input(z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() })),
  postAnythingNestedOneOfObjectWithNestedOneOf: oc
    .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
    .input(
      z.strictObject({
        config: z
          .xor([
            Object1Schema,
            Object2Schema,
            z.xor([
              z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
              z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
            ]),
          ])
          .exactOptional(),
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
      z.object({
        event: z
          .xor([
            z.any().meta({ description: 'oneof one' }),
            z.any().meta({ description: 'oneof two' }),
          ])
          .exactOptional(),
      }),
    ),
}
