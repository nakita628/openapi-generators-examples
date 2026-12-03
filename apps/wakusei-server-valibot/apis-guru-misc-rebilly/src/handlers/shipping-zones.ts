import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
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
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(ShippingZoneSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      countries: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
              v.description('Country ISO Alpha-2 code.'),
            ),
          ),
          v.description(
            'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
          ),
        ),
      ),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The shipping zone created time.')),
      ),
      isDefault: v.optional(
        v.pipe(
          v.any(),
          v.description('Is this Shipping Zone default.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The shipping zone name.'),
      ),
      rates: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              PriceBasedShippingRateSchema,
              v.description('Price based shipping rate instruction.'),
            ),
          ),
          v.description('Price-based shipping rate instructions.'),
        ),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The shipping zone updated time.')),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
