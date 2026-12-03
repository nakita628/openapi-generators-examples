import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PriceBasedShippingRateSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ShippingZoneSchema,
} from '../components'

const t = initTRPC.create()

export const shippingZonesRouter = t.router({
  getShippingZones: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(ShippingZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShippingZones: t.procedure
    .input(ShippingZoneSchema)
    .output(ShippingZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingZonesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(ShippingZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShippingZonesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShippingZonesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
