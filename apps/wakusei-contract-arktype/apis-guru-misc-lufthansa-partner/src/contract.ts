import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ searchID: type('string') }))
    .output(type('string')),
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
    .output(type('string')),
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
    .output(type('string')),
  getOffersFaresDeeplink: oc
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
    .output(type('string')),
  getOffersFaresDeeplinkFfp: oc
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
    .output(type('string')),
  getOffersFaresDeeplinkItco: oc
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
    .output(type('string')),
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
      type({
        catalogues: type('string'),
        segments: type('string'),
        carriers: type('string'),
        'travelers?': type('string'),
        'fare-types?': type('string'),
      }),
    )
    .output(type('string')),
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
    .output(type('string')),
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
    .output(type('string')),
  getOffersOndRouteOriginDestination: oc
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
    .output(type('string')),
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
      type({
        'catalogues?': type('string'),
        'new-routes?': type('string'),
        'old-routes?': type('string'),
      }),
    )
    .output(type('string')),
  getOffersOndTop: oc
    .route({
      method: 'GET',
      path: '/offers/ond/top',
      tags: ['Offers'],
      summary: 'Top OND',
      description: 'Returns LH Top routes per country or across all countries',
    })
    .input(type({ 'catalogues?': type('string'), 'origin?': type('string') }))
    .output(type('string')),
  getOrdersOrdersOrderIDName: oc
    .route({
      method: 'GET',
      path: '/orders/orders/{orderID}/{name}',
      tags: ['Orders'],
      summary: 'Orders',
      description:
        'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    })
    .input(type({ orderID: type('string'), name: type('string') }))
    .output(type('string')),
  putPreflightAutocheckinTicketnumber: oc
    .route({
      method: 'PUT',
      path: '/preflight/autocheckin/{ticketnumber}',
      tags: ['Preflight'],
      summary: 'Auto Check-In',
      description:
        'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    })
    .input(type({ ticketnumber: type('string'), emailAddress: type('string') }))
    .output(type('string')),
  getPromotionsPriceoffersFlightsOndOriginDestination: oc
    .route({
      method: 'GET',
      path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
      tags: ['Promotions'],
      summary: 'Price Offers',
      description: 'Retrieve a best price offer given an origin and destination.',
    })
    .input(
      type({
        origin: type('string'),
        destination: type('string'),
        departureDate: type('string'),
        returnDate: type('string'),
        'service?': type('string'),
      }),
    )
    .output(type('string')),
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
      type({ aircraftCode: type('string'), cabinCode: type('string'), 'lang?': type('string') }),
    )
    .output(type('string')),
}
