import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersFaresAllfares: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string(), 'economy'),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.string(), 'smart'),
        trackingid: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresBestfares: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'trip-duration': v.string(),
        range: v.string(),
        'cabin-class': v.optional(v.string()),
        country: v.optional(v.string()),
        trackingid: v.optional(v.string()),
        'fare-family': v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplink: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        origin: v.optional(v.string()),
        'origin-name': v.optional(v.string()),
        destination: v.optional(v.string()),
        'destination-name': v.optional(v.string()),
        'travel-date': v.optional(v.string()),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        'outbound-segments': v.optional(v.string()),
        'return-segments': v.optional(v.string()),
        travelers: v.optional(v.string()),
        fare: v.optional(v.string()),
        'net-fare': v.optional(v.string()),
        'fare-currency': v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkFfp: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        travelers: v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkItco: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'outbound-segments': v.string(),
        fare: v.string(),
        'fare-currency': v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        'return-segments': v.optional(v.string()),
        travelers: v.optional(v.string()),
        'net-fare': v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresFares: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        segments: v.string(),
        carriers: v.string(),
        travelers: v.optional(v.string()),
        'fare-types': v.optional(v.string(), 'basic'),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresLowestfares: t.procedure
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.string(), 'basic'),
        country: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresSubscriptions: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        'cabin-class': v.string(),
        'trip-duration': v.string(),
        email: v.string(),
        lang: v.string(),
        country: v.optional(v.string()),
        trackingid: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndRouteOriginDestination: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        catalogues: v.optional(v.string(), 'LH'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndStatus: t.procedure
    .input(
      v.object({
        catalogues: v.optional(v.string(), 'LH'),
        'new-routes': v.optional(v.string()),
        'old-routes': v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndTop: t.procedure
    .input(v.object({ catalogues: v.optional(v.string(), 'LH'), origin: v.optional(v.string()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
