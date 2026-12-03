import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ShippingZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShippingZones: t.procedure
    .input(Schema.toStandardSchemaV1(ShippingZoneSchema))
    .output(Schema.toStandardSchemaV1(ShippingZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingZonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShippingZonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(SelfLinkSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          countries: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
                description: 'Country ISO Alpha-2 code.',
              }),
            ).annotate({
              description:
                'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
            }),
          ),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The shipping zone created time.' }),
          ),
          isDefault: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Is this Shipping Zone default.',
              readOnly: true,
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The shipping zone name.' }),
          rates: Schema.optionalKey(
            Schema.Array(
              PriceBasedShippingRateSchema.annotate({
                description: 'Price based shipping rate instruction.',
              }),
            ).annotate({ description: 'Price-based shipping rate instructions.' }),
          ),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The shipping zone updated time.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShippingZonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
