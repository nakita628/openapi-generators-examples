import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ searchID: z.string() }))
    .output(z.string()),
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
    .output(z.string()),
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
    .output(z.string()),
  getOffersFaresDeeplink: oc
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
    .output(z.string()),
  getOffersFaresDeeplinkFfp: oc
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
    .output(z.string()),
  getOffersFaresDeeplinkItco: oc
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
    .output(z.string()),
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
      z.object({
        catalogues: z.string(),
        segments: z.string(),
        carriers: z.string(),
        travelers: z.string().exactOptional(),
        'fare-types': z.string().default('basic').exactOptional(),
      }),
    )
    .output(z.string()),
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
    .output(z.string()),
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
    .output(z.string()),
  getOffersOndRouteOriginDestination: oc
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
    .output(z.string()),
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
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        'new-routes': z.string().exactOptional(),
        'old-routes': z.string().exactOptional(),
      }),
    )
    .output(z.string()),
  getOffersOndTop: oc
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
    .output(z.string()),
  getOrdersOrdersOrderIDName: oc
    .route({
      method: 'GET',
      path: '/orders/orders/{orderID}/{name}',
      tags: ['Orders'],
      summary: 'Orders',
      description:
        'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    })
    .input(z.object({ orderID: z.string(), name: z.string() }))
    .output(z.string()),
  putPreflightAutocheckinTicketnumber: oc
    .route({
      method: 'PUT',
      path: '/preflight/autocheckin/{ticketnumber}',
      tags: ['Preflight'],
      summary: 'Auto Check-In',
      description:
        'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    })
    .input(z.object({ ticketnumber: z.string(), emailAddress: z.string() }))
    .output(z.string()),
  getPromotionsPriceoffersFlightsOndOriginDestination: oc
    .route({
      method: 'GET',
      path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
      tags: ['Promotions'],
      summary: 'Price Offers',
      description: 'Retrieve a best price offer given an origin and destination.',
    })
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        departureDate: z.string(),
        returnDate: z.string(),
        service: z.string().default('amadeusBestPrice').exactOptional(),
      }),
    )
    .output(z.string()),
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
      z.object({
        aircraftCode: z.string(),
        cabinCode: z.string().default('C'),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.string()),
}
