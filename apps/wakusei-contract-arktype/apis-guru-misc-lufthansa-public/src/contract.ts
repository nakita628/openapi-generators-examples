import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { AirportResponseSchema } from './components'

export const contract = {
  getCargoGetRouteOriginDestinationFromDateProductCode: oc
    .route({
      method: 'GET',
      path: '/cargo/getRoute/{origin}-{destination}/{fromDate}/{productCode}',
      tags: ['Cargo'],
      summary: 'Retrieve all flights',
      description:
        'Retrieve a list of all possible flights (both direct and connecting) between two airports on a given date. Routes are available for today and up to days in the future.',
    })
    .input(
      type({
        origin: type('string'),
        destination: type('string'),
        fromDate: type('string'),
        productCode: type.enumerated(
          'FAN',
          'FCO',
          'FCP',
          'FDG',
          'FTF',
          'FUN',
          'FWN',
          'YCO',
          'YCP',
          'YDG',
          'YNB',
          'YNZ',
          'YTF',
          'YUN',
          'ZXB',
          'ZXF',
          'ZXR',
        ),
      }),
    )
    .output(type({})),
  getCargoShipmentTrackingAWBPrefixAWBNumber: oc
    .route({
      method: 'GET',
      path: '/cargo/shipmentTracking/{aWBPrefix}-{aWBNumber}',
      tags: ['Cargo'],
      summary: 'Shipment Tracking',
      description:
        'With this tracking service you can easily retrieve your shipment or flight status information.',
    })
    .input(type({ aWBPrefix: type('string'), aWBNumber: type('string') }))
    .output(type({})),
  getOffersLoungesLocation: oc
    .route({
      method: 'GET',
      path: '/offers/lounges/{location}',
      tags: ['Offers'],
      summary: 'Lounges',
      description: 'Lounge information',
    })
    .input(
      type({
        location: type('string'),
        'cabinClass?': type('string'),
        'tierCode?': type('string'),
        'lang?': type('string'),
      }),
    )
    .output(type({})),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: oc
    .route({
      method: 'GET',
      path: '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
      tags: ['Offers'],
      summary: 'Seat Maps',
      description: 'Cabin layout and seat characteristics.',
    })
    .input(
      type({
        flightNumber: type('string'),
        origin: type('string'),
        destination: type('string'),
        date: type('string'),
        cabinClass: type('string'),
      }),
    )
    .output(type({})),
  getOperationsFlightstatusArrivalsAirportCodeFromDateTime: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/arrivals/{airportCode}/{fromDateTime}',
      tags: ['Operations'],
      summary: 'Flight Status at Arrival Airport',
      description:
        'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
    })
    .input(
      type({
        airportCode: type('string'),
        fromDateTime: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getOperationsFlightstatusDeparturesAirportCodeFromDateTime: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/departures/{airportCode}/{fromDateTime}',
      tags: ['Operations'],
      summary: 'Flight Status at Departure Airport',
      description:
        'Status of all departures from a given airport up to 4 hours from the provided date time.',
    })
    .input(
      type({
        airportCode: type('string'),
        fromDateTime: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getOperationsFlightstatusRouteOriginDestinationDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/route/{origin}/{destination}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status by Route',
      description: 'Status of flights between a given origin and destination on a given date.',
    })
    .input(
      type({
        origin: type('string'),
        destination: type('string'),
        date: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getOperationsFlightstatusFlightNumberDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/{flightNumber}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status',
      description: 'Status of a particular flight (boarding, delayed, etc.).',
    })
    .input(
      type({
        flightNumber: type('string'),
        date: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getOperationsSchedulesOriginDestinationFromDateTime: oc
    .route({
      method: 'GET',
      path: '/operations/schedules/{origin}/{destination}/{fromDateTime}',
      tags: ['Operations'],
      summary: 'Flight Schedules',
      description: 'Scheduled flights between given airports on a given date.',
    })
    .input(
      type({
        origin: type('string'),
        destination: type('string'),
        fromDateTime: type('string'),
        'directFlights?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getReferencesAircraftAircraftCode: oc
    .route({
      method: 'GET',
      path: '/references/aircraft/{aircraftCode}',
      tags: ['Reference Data'],
      summary: 'Aircraft',
      description: 'List all aircraft types or one specific aircraft type.',
    })
    .input(
      type({ aircraftCode: type('string'), 'limit?': type('string'), 'offset?': type('string') }),
    )
    .output(type({})),
  getReferencesAirlinesAirlineCode: oc
    .route({
      method: 'GET',
      path: '/references/airlines/{airlineCode}',
      tags: ['Reference Data'],
      summary: 'Airlines',
      description: 'List all airlines or one specific airline.',
    })
    .input(
      type({ airlineCode: type('string'), 'limit?': type('string'), 'offset?': type('string') }),
    )
    .output(type({})),
  getReferencesAirportsNearestLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/references/airports/nearest/{latitude},{longitude}',
      tags: ['Reference Data'],
      summary: 'Nearest Airports',
      description:
        'List the 5 closest airports to the given latitude and longitude, irrespective of the radius of the reference point.',
    })
    .input(
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lang?': type('string'),
      }),
    )
    .output(type({})),
  getReferencesAirportsAirportCode: oc
    .route({
      method: 'GET',
      path: '/references/airports/{airportCode}',
      tags: ['Reference Data'],
      summary: 'Airports',
      description:
        'List all airports or one specific airport. All airports response is very large. It is possible to request the response in a specific language.',
    })
    .input(
      type({
        airportCode: type('string'),
        'lang?': type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
        'LHoperated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AirportResponseSchema),
  getReferencesCitiesCityCode: oc
    .route({
      method: 'GET',
      path: '/references/cities/{cityCode}',
      tags: ['Reference Data'],
      summary: 'Cities',
      description:
        'List all cities or one specific city. It is possible to request the response in a specific language.',
    })
    .input(
      type({
        cityCode: type('string'),
        'lang?': type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
  getReferencesCountriesCountryCode: oc
    .route({
      method: 'GET',
      path: '/references/countries/{countryCode}',
      tags: ['Reference Data'],
      summary: 'Countries',
      description:
        'List all countries or one specific country. It is possible to request the response in a specific language.',
    })
    .input(
      type({
        countryCode: type('string'),
        'lang?': type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(type({})),
}
