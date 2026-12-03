import { os } from '@orpc/server'
import * as z from 'zod'

export const getOffersFaresAllfares = os
  .route({
    method: 'GET',
    path: '/offers/fares/allfares',
    tags: ['Offers'],
    summary: 'All Fares',
    description:
      'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresBestfares = os
  .route({
    method: 'GET',
    path: '/offers/fares/bestfares',
    tags: ['Offers'],
    summary: 'Best Fares',
    description:
      'Retrieve best fares for the requested journey across multiple days or multiple months.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresDeeplink = os
  .route({
    method: 'GET',
    path: '/offers/fares/deeplink',
    tags: ['Offers'],
    summary: 'Deep Links',
    description: 'Returns valid deep links for the provided input parameters',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresDeeplinkFfp = os
  .route({
    method: 'GET',
    path: '/offers/fares/deeplink/ffp',
    tags: ['Offers'],
    summary: 'LH Deep Links - FFP',
    description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresDeeplinkItco = os
  .route({
    method: 'GET',
    path: '/offers/fares/deeplink/itco',
    tags: ['Offers'],
    summary: 'LH Deep Links - ITCO',
    description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresFares = os
  .route({
    method: 'GET',
    path: '/offers/fares/fares',
    tags: ['Offers'],
    summary: 'Fares',
    description:
      'Retrieve all available fares per fare family for a specific Origin & Destination on a given date',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresLowestfares = os
  .route({
    method: 'GET',
    path: '/offers/fares/lowestfares',
    tags: ['Offers'],
    summary: 'Lowest Fares',
    description:
      'Retrieve lowest fare for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS & LH',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersFaresSubscriptions = os
  .route({
    method: 'GET',
    path: '/offers/fares/subscriptions',
    tags: ['Offers'],
    summary: 'Fares Subscriptions',
    description:
      'Create a subscription for best price O&D. Receive regular updates on lowest fares',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersOndRouteOriginDestination = os
  .route({
    method: 'GET',
    path: '/offers/ond/route/{origin}/{destination}',
    tags: ['Offers'],
    summary: 'OND Route',
    description: 'Returns LH route origin & destination information',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersOndStatus = os
  .route({
    method: 'GET',
    path: '/offers/ond/status',
    tags: ['Offers'],
    summary: 'OND Status',
    description:
      'Returns LH network route status information. Search for recently added or retired routes',
  })
  .input(
    z.object({
      catalogues: z.string().default('LH').exactOptional(),
      'new-routes': z.string().exactOptional(),
      'old-routes': z.string().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersOndTop = os
  .route({
    method: 'GET',
    path: '/offers/ond/top',
    tags: ['Offers'],
    summary: 'Top OND',
    description: 'Returns LH Top routes per country or across all countries',
  })
  .input(
    z.object({
      catalogues: z.string().default('LH').exactOptional(),
      origin: z.string().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
