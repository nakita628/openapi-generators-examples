import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    description: 'Returns a list of text products',
    successDescription: 'success',
  })
  .input(
    type({
      'location?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'office?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}$/)).array(),
        ),
      ),
      'wmoid?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
        ),
      ),
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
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
  .input(type({ productId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}',
    description: 'Returns a list of text products of a given type',
    successDescription: 'success',
  })
  .input(type({ typeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocations = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations',
    description: 'Returns a list of valid text product issuance locations for a given product type',
    successDescription: 'success',
  })
  .input(type({ typeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsLocationsLocationIdTypes = os
  .route({
    method: 'GET',
    path: '/products/locations/{locationId}/types',
    description: 'Returns a list of valid text product types for a given issuance location',
    successDescription: 'success',
  })
  .input(type({ locationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}',
    description: 'Returns a list of text products of a given type for a given issuance location',
    successDescription: 'success',
  })
  .input(type({ typeId: type('string'), locationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationIdLatest = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}/latest',
    description:
      'Returns latest text products of a given type for a given issuance location with product text',
    successDescription: 'success',
  })
  .input(type({ typeId: type('string'), locationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
