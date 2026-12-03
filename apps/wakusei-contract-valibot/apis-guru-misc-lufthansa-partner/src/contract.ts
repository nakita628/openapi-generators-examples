import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getBaggageBaggagetripandcontactSearchID: oc
    .route({
      method: 'GET',
      path: '/baggage/baggagetripandcontact/{searchID}',
      tags: ['Baggage'],
      summary: 'Baggage Trip and Contact',
      description:
        'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
    })
    .input(v.object({ searchID: v.string() }))
    .output(v.string()),
  getOffersFaresAllfares: oc
    .route({
      method: 'GET',
      path: '/offers/fares/allfares',
      tags: ['Offers'],
      summary: 'All Fares',
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
    })
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.optional(v.string(), 'economy')),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.optional(v.string(), 'smart')),
        trackingid: v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getOffersFaresBestfares: oc
    .route({
      method: 'GET',
      path: '/offers/fares/bestfares',
      tags: ['Offers'],
      summary: 'Best Fares',
      description:
        'Retrieve best fares for the requested journey across multiple days or multiple months.',
    })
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
    .output(v.string()),
  getOffersFaresDeeplink: oc
    .route({
      method: 'GET',
      path: '/offers/fares/deeplink',
      tags: ['Offers'],
      summary: 'Deep Links',
      description: 'Returns valid deep links for the provided input parameters',
    })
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
    .output(v.string()),
  getOffersFaresDeeplinkFfp: oc
    .route({
      method: 'GET',
      path: '/offers/fares/deeplink/ffp',
      tags: ['Offers'],
      summary: 'LH Deep Links - FFP',
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
    })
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
    .output(v.string()),
  getOffersFaresDeeplinkItco: oc
    .route({
      method: 'GET',
      path: '/offers/fares/deeplink/itco',
      tags: ['Offers'],
      summary: 'LH Deep Links - ITCO',
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
    })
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
    .output(v.string()),
  getOffersFaresFares: oc
    .route({
      method: 'GET',
      path: '/offers/fares/fares',
      tags: ['Offers'],
      summary: 'Fares',
      description:
        'Retrieve all available fares per fare family for a specific Origin & Destination on a given date',
    })
    .input(
      v.object({
        catalogues: v.string(),
        segments: v.string(),
        carriers: v.string(),
        travelers: v.optional(v.string()),
        'fare-types': v.optional(v.optional(v.string(), 'basic')),
      }),
    )
    .output(v.string()),
  getOffersFaresLowestfares: oc
    .route({
      method: 'GET',
      path: '/offers/fares/lowestfares',
      tags: ['Offers'],
      summary: 'Lowest Fares',
      description:
        'Retrieve lowest fare for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS & LH',
    })
    .input(
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.optional(v.string(), 'basic')),
        country: v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getOffersFaresSubscriptions: oc
    .route({
      method: 'GET',
      path: '/offers/fares/subscriptions',
      tags: ['Offers'],
      summary: 'Fares Subscriptions',
      description:
        'Create a subscription for best price O&D. Receive regular updates on lowest fares',
    })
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
    .output(v.string()),
  getOffersOndRouteOriginDestination: oc
    .route({
      method: 'GET',
      path: '/offers/ond/route/{origin}/{destination}',
      tags: ['Offers'],
      summary: 'OND Route',
      description: 'Returns LH route origin & destination information',
    })
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        catalogues: v.optional(v.optional(v.string(), 'LH')),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getOffersOndStatus: oc
    .route({
      method: 'GET',
      path: '/offers/ond/status',
      tags: ['Offers'],
      summary: 'OND Status',
      description:
        'Returns LH network route status information. Search for recently added or retired routes',
    })
    .input(
      v.object({
        catalogues: v.optional(v.optional(v.string(), 'LH')),
        'new-routes': v.optional(v.string()),
        'old-routes': v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getOffersOndTop: oc
    .route({
      method: 'GET',
      path: '/offers/ond/top',
      tags: ['Offers'],
      summary: 'Top OND',
      description: 'Returns LH Top routes per country or across all countries',
    })
    .input(
      v.object({
        catalogues: v.optional(v.optional(v.string(), 'LH')),
        origin: v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getOrdersOrdersOrderIDName: oc
    .route({
      method: 'GET',
      path: '/orders/orders/{orderID}/{name}',
      tags: ['Orders'],
      summary: 'Orders',
      description:
        'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    })
    .input(v.object({ orderID: v.string(), name: v.string() }))
    .output(v.string()),
  putPreflightAutocheckinTicketnumber: oc
    .route({
      method: 'PUT',
      path: '/preflight/autocheckin/{ticketnumber}',
      tags: ['Preflight'],
      summary: 'Auto Check-In',
      description:
        'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    })
    .input(v.object({ ticketnumber: v.string(), emailAddress: v.string() }))
    .output(v.string()),
  getPromotionsPriceoffersFlightsOndOriginDestination: oc
    .route({
      method: 'GET',
      path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
      tags: ['Promotions'],
      summary: 'Price Offers',
      description: 'Retrieve a best price offer given an origin and destination.',
    })
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        departureDate: v.string(),
        returnDate: v.string(),
        service: v.optional(v.optional(v.string(), 'amadeusBestPrice')),
      }),
    )
    .output(v.string()),
  getReferencesSeatdetailsAircraftCodeCabinCode: oc
    .route({
      method: 'GET',
      path: '/references/seatdetails/{aircraftCode}/{cabinCode}',
      tags: ['Reference Data'],
      summary: 'Seat Details',
      description:
        'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    })
    .input(
      v.object({
        aircraftCode: v.string(),
        cabinCode: v.optional(v.string(), 'C'),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.string()),
}
