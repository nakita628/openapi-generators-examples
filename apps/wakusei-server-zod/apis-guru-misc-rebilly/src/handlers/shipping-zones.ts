import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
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
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(ShippingZoneSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      countries: z
        .array(
          z
            .string()
            .regex(/^[A-Z]{2}$/)
            .meta({ description: 'Country ISO Alpha-2 code.' }),
        )
        .meta({
          description:
            'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
        })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'The shipping zone created time.',
      }).exactOptional(),
      isDefault: z
        .any()
        .meta({ description: 'Is this Shipping Zone default.', readOnly: true })
        .exactOptional(),
      name: z.string().max(255).meta({ description: 'The shipping zone name.' }),
      rates: z
        .array(
          PriceBasedShippingRateSchema.meta({
            description: 'Price based shipping rate instruction.',
          }),
        )
        .meta({ description: 'Price-based shipping rate instructions.' })
        .exactOptional(),
      updatedTime: ServerTimestampSchema.meta({
        description: 'The shipping zone updated time.',
      }).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
