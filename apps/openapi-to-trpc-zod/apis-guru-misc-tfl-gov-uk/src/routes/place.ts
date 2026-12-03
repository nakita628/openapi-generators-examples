import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        radius: z.number().exactOptional(),
        categories: z.array(z.string()).exactOptional(),
        includeChildren: z.boolean().exactOptional(),
        type: z.array(z.string()).exactOptional(),
        activeOnly: z.boolean().exactOptional(),
        numberOfPlacesToReturn: z.int32().exactOptional(),
        'placeGeo.swLat': z.number().exactOptional(),
        'placeGeo.swLon': z.number().exactOptional(),
        'placeGeo.neLat': z.number().exactOptional(),
        'placeGeo.neLon': z.number().exactOptional(),
        'placeGeo.lat': z.number().exactOptional(),
        'placeGeo.lon': z.number().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceAddressStreetsPostcode: t.procedure
    .input(
      z.object({
        postcode: z.string(),
        'postcodeInput.postcode': z
          .string()
          .regex(
            /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
          )
          .exactOptional(),
        Postcode: z.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaCategories: t.procedure
    .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaPlaceTypes: t.procedure
    .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceSearch: t.procedure
    .input(z.object({ name: z.string(), types: z.array(z.string()).exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeTypes: t.procedure
    .input(z.object({ types: z.array(z.string()), activeOnly: z.boolean().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceId: t.procedure
    .input(z.object({ id: z.string(), includeChildren: z.boolean().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeAtLatLon: t.procedure
    .input(
      z.object({
        type: z.array(z.string()),
        lat: z.string(),
        lon: z.string(),
        'location.lat': z.number(),
        'location.lon': z.number(),
        Lat: z.string(),
        Lon: z.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeOverlayZLatLonWidthHeight: t.procedure
    .input(
      z.object({
        z: z.int32(),
        type: z.array(z.string()),
        width: z.int32(),
        height: z.int32(),
        lat: z.string(),
        lon: z.string(),
        'location.lat': z.number(),
        'location.lon': z.number(),
        Lat: z.string(),
        Lon: z.string(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
