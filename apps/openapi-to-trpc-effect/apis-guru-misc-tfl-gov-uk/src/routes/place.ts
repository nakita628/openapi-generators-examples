import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../components'

const t = initTRPC.create()

export const PlaceRouter = t.router({
  getPlace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radius: Schema.optionalKey(Schema.Number),
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          includeChildren: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          activeOnly: Schema.optionalKey(Schema.Boolean),
          numberOfPlacesToReturn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'placeGeo.swLat': Schema.optionalKey(Schema.Number),
          'placeGeo.swLon': Schema.optionalKey(Schema.Number),
          'placeGeo.neLat': Schema.optionalKey(Schema.Number),
          'placeGeo.neLon': Schema.optionalKey(Schema.Number),
          'placeGeo.lat': Schema.optionalKey(Schema.Number),
          'placeGeo.lon': Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceAddressStreetsPostcode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postcode: Schema.String,
          'postcodeInput.postcode': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
              ),
            ),
          ),
          Postcode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaPlaceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.Array(Schema.String),
          activeOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, includeChildren: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeAtLatLon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Array(Schema.String),
          lat: Schema.String,
          lon: Schema.String,
          'location.lat': Schema.Number,
          'location.lon': Schema.Number,
          Lat: Schema.String,
          Lon: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeOverlayZLatLonWidthHeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          z: Schema.Number.check(Schema.isInt32()),
          type: Schema.Array(Schema.String),
          width: Schema.Number.check(Schema.isInt32()),
          height: Schema.Number.check(Schema.isInt32()),
          lat: Schema.String,
          lon: Schema.String,
          'location.lat': Schema.Number,
          'location.lon': Schema.Number,
          Lat: Schema.String,
          Lon: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
