import { os } from '@orpc/server'
import * as z from 'zod'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    description: 'Returns a list of text products',
    successDescription: 'success',
  })
  .input(
    z.object({
      location: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      office: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}$/)),
          ),
        )
        .exactOptional(),
      wmoid: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)),
          ),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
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
  .input(z.object({ productId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}',
    description: 'Returns a list of text products of a given type',
    successDescription: 'success',
  })
  .input(z.object({ typeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocations = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations',
    description: 'Returns a list of valid text product issuance locations for a given product type',
    successDescription: 'success',
  })
  .input(z.object({ typeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsLocationsLocationIdTypes = os
  .route({
    method: 'GET',
    path: '/products/locations/{locationId}/types',
    description: 'Returns a list of valid text product types for a given issuance location',
    successDescription: 'success',
  })
  .input(z.object({ locationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}',
    description: 'Returns a list of text products of a given type for a given issuance location',
    successDescription: 'success',
  })
  .input(z.object({ typeId: z.string(), locationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsTypesTypeIdLocationsLocationIdLatest = os
  .route({
    method: 'GET',
    path: '/products/types/{typeId}/locations/{locationId}/latest',
    description:
      'Returns latest text products of a given type for a given issuance location with product text',
    successDescription: 'success',
  })
  .input(z.object({ typeId: z.string(), locationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
