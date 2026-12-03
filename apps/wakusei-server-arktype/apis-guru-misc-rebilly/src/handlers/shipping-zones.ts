import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PriceBasedShippingRateSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ShippingZoneSchema,
} from '../components'

export const getShippingZones = os
  .route({
    method: 'GET',
    path: '/shipping-zones',
    tags: ['Shipping Zones'],
    summary: 'Retrieve a list of shipping zones',
    description: 'Retrieve a list of shipping zones.\n',
    successDescription: 'A list of shipping zones was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'q?': type('string'),
    }),
  )
  .output(type(ShippingZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShippingZones = os
  .route({
    method: 'POST',
    path: '/shipping-zones',
    tags: ['Shipping Zones'],
    summary: 'Create a Shipping Zone',
    description: 'Create a Shipping Zone.\n',
    successStatus: 201,
    successDescription: 'Shipping Zone was created.',
  })
  .input(ShippingZoneSchema)
  .output(ShippingZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShippingZonesId = os
  .route({
    method: 'GET',
    path: '/shipping-zones/{id}',
    tags: ['Shipping Zones'],
    summary: 'Retrieve a shipping zone',
    description: 'Retrieve a shipping zone with specified identifier string.\n',
    successDescription: 'Shipping zone was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(ShippingZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShippingZonesId = os
  .route({
    method: 'PUT',
    path: '/shipping-zones/{id}',
    tags: ['Shipping Zones'],
    summary: 'Create a shipping zone with predefined ID',
    description: 'Create a shipping zone with predefined identifier string.\n',
    successDescription: 'Shipping zone was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'countries?': type(
        type('string')
          .and(/^[A-Z]{2}$/)
          .describe('Country ISO Alpha-2 code.'),
      )
        .array()
        .describe(
          'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
        ),
      'createdTime?': ServerTimestampSchema.describe('The shipping zone created time.'),
      'isDefault?': type('unknown').describe('Is this Shipping Zone default.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The shipping zone name.'),
      'rates?': type(
        PriceBasedShippingRateSchema.describe('Price based shipping rate instruction.'),
      )
        .array()
        .describe('Price-based shipping rate instructions.'),
      'updatedTime?': ServerTimestampSchema.describe('The shipping zone updated time.'),
    }),
  )
  .output(ShippingZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShippingZonesId = os
  .route({
    method: 'DELETE',
    path: '/shipping-zones/{id}',
    tags: ['Shipping Zones'],
    summary: 'Delete a shipping zone',
    description: 'Delete a shipping zone with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Shipping zone was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
