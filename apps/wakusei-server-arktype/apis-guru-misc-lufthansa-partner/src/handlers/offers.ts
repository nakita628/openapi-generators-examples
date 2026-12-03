import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      catalogues: type('string'),
      origin: type('string'),
      destination: type('string'),
      'travel-date': type('string'),
      'return-date?': type('string'),
      'cabin-class?': type('string'),
      'travelers?': type('string'),
      'fare-family?': type('string'),
      'trackingid?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      origin: type('string'),
      destination: type('string'),
      'travel-date': type('string'),
      'trip-duration': type('string'),
      range: type('string'),
      'cabin-class?': type('string'),
      'country?': type('string'),
      'trackingid?': type('string'),
      'fare-family?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      trackingid: type('string'),
      country: type('string'),
      lang: type('string'),
      'origin?': type('string'),
      'origin-name?': type('string'),
      'destination?': type('string'),
      'destination-name?': type('string'),
      'travel-date?': type('string'),
      'return-date?': type('string'),
      'cabin-class?': type('string'),
      'outbound-segments?': type('string'),
      'return-segments?': type('string'),
      'travelers?': type('string'),
      'fare?': type('string'),
      'net-fare?': type('string'),
      'fare-currency?': type('string'),
      'partnerid?': type('string'),
      'encryption-key?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      origin: type('string'),
      destination: type('string'),
      'travel-date': type('string'),
      trackingid: type('string'),
      country: type('string'),
      lang: type('string'),
      'return-date?': type('string'),
      'cabin-class?': type('string'),
      'travelers?': type('string'),
      'partnerid?': type('string'),
      'encryption-key?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      origin: type('string'),
      destination: type('string'),
      'travel-date': type('string'),
      'outbound-segments': type('string'),
      fare: type('string'),
      'fare-currency': type('string'),
      trackingid: type('string'),
      country: type('string'),
      lang: type('string'),
      'return-date?': type('string'),
      'cabin-class?': type('string'),
      'return-segments?': type('string'),
      'travelers?': type('string'),
      'net-fare?': type('string'),
      'partnerid?': type('string'),
      'encryption-key?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      segments: type('string'),
      carriers: type('string'),
      'travelers?': type('string'),
      'fare-types?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      catalogues: type('string'),
      origin: type('string'),
      destination: type('string'),
      'travel-date': type('string'),
      'return-date?': type('string'),
      'cabin-class?': type('string'),
      'travelers?': type('string'),
      'fare-family?': type('string'),
      'country?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      origin: type('string'),
      destination: type('string'),
      'cabin-class': type('string'),
      'trip-duration': type('string'),
      email: type('string'),
      lang: type('string'),
      'country?': type('string'),
      'trackingid?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      origin: type('string'),
      destination: type('string'),
      'catalogues?': type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
    }),
  )
  .output(type('string'))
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
    type({
      'catalogues?': type('string'),
      'new-routes?': type('string'),
      'old-routes?': type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersOndTop = os
  .route({
    method: 'GET',
    path: '/offers/ond/top',
    tags: ['Offers'],
    summary: 'Top OND',
    description: 'Returns LH Top routes per country or across all countries',
  })
  .input(type({ 'catalogues?': type('string'), 'origin?': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
