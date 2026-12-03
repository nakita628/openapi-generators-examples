import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TextProductCollectionSchema,
  TextProductLocationCollectionSchema,
  TextProductSchema,
  TextProductTypeCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          office: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z]{4}$/))),
          ),
          wmoid: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z]{4}\d{2}$/))),
          ),
          type: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextProductCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocations: t.procedure
    .output(Schema.toStandardSchemaV1(TextProductLocationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(TextProductTypeCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TextProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TextProductCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TextProductLocationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocationsLocationIdTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TextProductTypeCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typeId: Schema.String, locationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextProductCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationIdLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typeId: Schema.String, locationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
