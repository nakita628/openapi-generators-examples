import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          sort: v.array(v.string()),
          q: v.string(),
        }),
      ),
    )
    .output(v.array(ShippingZoneSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ShippingZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShippingZonesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShippingZonesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
