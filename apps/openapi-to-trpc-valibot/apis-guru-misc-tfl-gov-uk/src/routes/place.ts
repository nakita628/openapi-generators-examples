import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          radius: v.number(),
          categories: v.array(v.string()),
          includeChildren: v.boolean(),
          type: v.array(v.string()),
          activeOnly: v.boolean(),
          numberOfPlacesToReturn: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'placeGeo.swLat': v.number(),
          'placeGeo.swLon': v.number(),
          'placeGeo.neLat': v.number(),
          'placeGeo.neLon': v.number(),
          'placeGeo.lat': v.number(),
          'placeGeo.lon': v.number(),
        }),
      ),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceAddressStreetsPostcode: t.procedure
    .input(
      v.object({
        postcode: v.string(),
        'postcodeInput.postcode': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
            ),
          ),
        ),
        Postcode: v.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaCategories: t.procedure
    .output(v.array(TflApiPresentationEntitiesPlaceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaPlaceTypes: t.procedure
    .output(v.array(TflApiPresentationEntitiesPlaceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceSearch: t.procedure
    .input(v.object({ name: v.string(), types: v.optional(v.array(v.string())) }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeTypes: t.procedure
    .input(v.object({ types: v.array(v.string()), activeOnly: v.optional(v.boolean()) }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceId: t.procedure
    .input(v.object({ id: v.string(), includeChildren: v.optional(v.boolean()) }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeAtLatLon: t.procedure
    .input(
      v.object({
        type: v.array(v.string()),
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.number(),
        'location.lon': v.number(),
        Lat: v.string(),
        Lon: v.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeOverlayZLatLonWidthHeight: t.procedure
    .input(
      v.object({
        z: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        type: v.array(v.string()),
        width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.number(),
        'location.lon': v.number(),
        Lat: v.string(),
        Lon: v.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
