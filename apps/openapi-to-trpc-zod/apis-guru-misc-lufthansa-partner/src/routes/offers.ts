import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersFaresAllfares: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().default('economy').exactOptional(),
        travelers: z.string().exactOptional(),
        'fare-family': z.string().default('smart').exactOptional(),
        trackingid: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresBestfares: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'trip-duration': z.string(),
        range: z.string(),
        'cabin-class': z.string().exactOptional(),
        country: z.string().exactOptional(),
        trackingid: z.string().exactOptional(),
        'fare-family': z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplink: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        origin: z.string().exactOptional(),
        'origin-name': z.string().exactOptional(),
        destination: z.string().exactOptional(),
        'destination-name': z.string().exactOptional(),
        'travel-date': z.string().exactOptional(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        'outbound-segments': z.string().exactOptional(),
        'return-segments': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        fare: z.string().exactOptional(),
        'net-fare': z.string().exactOptional(),
        'fare-currency': z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkFfp: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkItco: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'outbound-segments': z.string(),
        fare: z.string(),
        'fare-currency': z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        'return-segments': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        'net-fare': z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresFares: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        segments: z.string(),
        carriers: z.string(),
        travelers: z.string().exactOptional(),
        'fare-types': z.string().default('basic').exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresLowestfares: t.procedure
    .input(
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        'fare-family': z.string().default('basic').exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresSubscriptions: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        'cabin-class': z.string(),
        'trip-duration': z.string(),
        email: z.string(),
        lang: z.string(),
        country: z.string().exactOptional(),
        trackingid: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndRouteOriginDestination: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        catalogues: z.string().default('LH').exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndStatus: t.procedure
    .input(
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        'new-routes': z.string().exactOptional(),
        'old-routes': z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndTop: t.procedure
    .input(
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        origin: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
