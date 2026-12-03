import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDate: v.string(),
        productCode: v.picklist([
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
        ]),
      }),
    )
    .output(v.object({})),
  getCargoShipmentTrackingAWBPrefixAWBNumber: oc
    .route({
      method: 'GET',
      path: '/cargo/shipmentTracking/{aWBPrefix}-{aWBNumber}',
      tags: ['Cargo'],
      summary: 'Shipment Tracking',
      description:
        'With this tracking service you can easily retrieve your shipment or flight status information.',
    })
    .input(v.object({ aWBPrefix: v.string(), aWBNumber: v.string() }))
    .output(v.object({})),
  getOffersLoungesLocation: oc
    .route({
      method: 'GET',
      path: '/offers/lounges/{location}',
      tags: ['Offers'],
      summary: 'Lounges',
      description: 'Lounge information',
    })
    .input(
      v.object({
        location: v.string(),
        cabinClass: v.optional(v.string()),
        tierCode: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: oc
    .route({
      method: 'GET',
      path: '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
      tags: ['Offers'],
      summary: 'Seat Maps',
      description: 'Cabin layout and seat characteristics.',
    })
    .input(
      v.object({
        flightNumber: v.string(),
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        cabinClass: v.string(),
      }),
    )
    .output(v.object({})),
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
      v.object({
        airportCode: v.string(),
        fromDateTime: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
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
      v.object({
        airportCode: v.string(),
        fromDateTime: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  getOperationsFlightstatusRouteOriginDestinationDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/route/{origin}/{destination}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status by Route',
      description: 'Status of flights between a given origin and destination on a given date.',
    })
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  getOperationsFlightstatusFlightNumberDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/{flightNumber}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status',
      description: 'Status of a particular flight (boarding, delayed, etc.).',
    })
    .input(
      v.object({
        flightNumber: v.string(),
        date: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  getOperationsSchedulesOriginDestinationFromDateTime: oc
    .route({
      method: 'GET',
      path: '/operations/schedules/{origin}/{destination}/{fromDateTime}',
      tags: ['Operations'],
      summary: 'Flight Schedules',
      description: 'Scheduled flights between given airports on a given date.',
    })
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDateTime: v.string(),
        directFlights: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  getReferencesAircraftAircraftCode: oc
    .route({
      method: 'GET',
      path: '/references/aircraft/{aircraftCode}',
      tags: ['Reference Data'],
      summary: 'Aircraft',
      description: 'List all aircraft types or one specific aircraft type.',
    })
    .input(
      v.object({
        aircraftCode: v.optional(v.string(), '33P'),
        limit: v.optional(v.optional(v.string(), '20')),
        offset: v.optional(v.optional(v.string(), '0')),
      }),
    )
    .output(v.object({})),
  getReferencesAirlinesAirlineCode: oc
    .route({
      method: 'GET',
      path: '/references/airlines/{airlineCode}',
      tags: ['Reference Data'],
      summary: 'Airlines',
      description: 'List all airlines or one specific airline.',
    })
    .input(
      v.object({
        airlineCode: v.optional(v.string(), 'LH'),
        limit: v.optional(v.optional(v.string(), '20')),
        offset: v.optional(v.optional(v.string(), '0')),
      }),
    )
    .output(v.object({})),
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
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
      v.object({
        airportCode: v.optional(v.string(), 'TXL'),
        lang: v.optional(v.string()),
        limit: v.optional(v.optional(v.string(), '20')),
        offset: v.optional(v.optional(v.string(), '0')),
        LHoperated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        cityCode: v.optional(v.string(), 'BER'),
        lang: v.optional(v.string()),
        limit: v.optional(v.optional(v.string(), '20')),
        offset: v.optional(v.optional(v.string(), '0')),
      }),
    )
    .output(v.object({})),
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
      v.object({
        countryCode: v.optional(v.string(), 'DK'),
        lang: v.optional(v.string()),
        limit: v.optional(v.optional(v.string(), '20')),
        offset: v.optional(v.optional(v.string(), '0')),
      }),
    )
    .output(v.object({})),
}
