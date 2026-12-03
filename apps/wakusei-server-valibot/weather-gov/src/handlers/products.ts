import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    description: 'Returns a list of text products',
    successDescription: 'success',
  })
  .input(
    v.object({
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      office: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}$/))),
        ),
      ),
      wmoid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}\d{2}$/))),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsLocations = os
  .route({
    method: 'GET',
    path: '/products/locations',
    description: 'Returns a list of valid text product issuance locations',
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypes = os
  .route({
    method: 'GET',
    path: '/products/types',
    description: 'Returns a list of valid text product types and codes',
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsProductId = os
  .route({
    method: 'GET',
    path: '/products/{productId}',
    description: 'Returns a specific text product',
    successDescription: 'success',
  })
  .input(v.object({ productId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}',
    description: 'Returns a list of text products of a given type',
    successDescription: 'success',
  })
  .input(v.object({ typeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocations = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations',
    description: 'Returns a list of valid text product issuance locations for a given product type',
    successDescription: 'success',
  })
  .input(v.object({ typeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsLocationsLocationIdTypes = os
  .route({
    method: 'GET',
    path: '/products/locations/{locationId}/types',
    description: 'Returns a list of valid text product types for a given issuance location',
    successDescription: 'success',
  })
  .input(v.object({ locationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}',
    description: 'Returns a list of text products of a given type for a given issuance location',
    successDescription: 'success',
  })
  .input(v.object({ typeId: v.string(), locationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationIdLatest = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}/latest',
    description:
      'Returns latest text products of a given type for a given issuance location with product text',
    successDescription: 'success',
  })
  .input(v.object({ typeId: v.string(), locationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
