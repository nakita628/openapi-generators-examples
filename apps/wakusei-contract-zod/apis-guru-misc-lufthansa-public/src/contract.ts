import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        origin: z.string(),
        destination: z.string(),
        fromDate: z.string(),
        productCode: z.enum([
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
    .output(z.object({})),
  getCargoShipmentTrackingAWBPrefixAWBNumber: oc
    .route({
      method: 'GET',
      path: '/cargo/shipmentTracking/{aWBPrefix}-{aWBNumber}',
      tags: ['Cargo'],
      summary: 'Shipment Tracking',
      description:
        'With this tracking service you can easily retrieve your shipment or flight status information.',
    })
    .input(z.object({ aWBPrefix: z.string(), aWBNumber: z.string() }))
    .output(z.object({})),
  getOffersLoungesLocation: oc
    .route({
      method: 'GET',
      path: '/offers/lounges/{location}',
      tags: ['Offers'],
      summary: 'Lounges',
      description: 'Lounge information',
    })
    .input(
      z.object({
        location: z.string(),
        cabinClass: z.string().exactOptional(),
        tierCode: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: oc
    .route({
      method: 'GET',
      path: '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
      tags: ['Offers'],
      summary: 'Seat Maps',
      description: 'Cabin layout and seat characteristics.',
    })
    .input(
      z.object({
        flightNumber: z.string(),
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        cabinClass: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        airportCode: z.string(),
        fromDateTime: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        airportCode: z.string(),
        fromDateTime: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getOperationsFlightstatusRouteOriginDestinationDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/route/{origin}/{destination}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status by Route',
      description: 'Status of flights between a given origin and destination on a given date.',
    })
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getOperationsFlightstatusFlightNumberDate: oc
    .route({
      method: 'GET',
      path: '/operations/flightstatus/{flightNumber}/{date}',
      tags: ['Operations'],
      summary: 'Flight Status',
      description: 'Status of a particular flight (boarding, delayed, etc.).',
    })
    .input(
      z.object({
        flightNumber: z.string(),
        date: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getOperationsSchedulesOriginDestinationFromDateTime: oc
    .route({
      method: 'GET',
      path: '/operations/schedules/{origin}/{destination}/{fromDateTime}',
      tags: ['Operations'],
      summary: 'Flight Schedules',
      description: 'Scheduled flights between given airports on a given date.',
    })
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        fromDateTime: z.string(),
        directFlights: z.stringbool().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getReferencesAircraftAircraftCode: oc
    .route({
      method: 'GET',
      path: '/references/aircraft/{aircraftCode}',
      tags: ['Reference Data'],
      summary: 'Aircraft',
      description: 'List all aircraft types or one specific aircraft type.',
    })
    .input(
      z.object({
        aircraftCode: z.string().default('33P'),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({})),
  getReferencesAirlinesAirlineCode: oc
    .route({
      method: 'GET',
      path: '/references/airlines/{airlineCode}',
      tags: ['Reference Data'],
      summary: 'Airlines',
      description: 'List all airlines or one specific airline.',
    })
    .input(
      z.object({
        airlineCode: z.string().default('LH'),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        latitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        longitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        airportCode: z.string().default('TXL'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
        LHoperated: z.stringbool().exactOptional(),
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
      z.object({
        cityCode: z.string().default('BER'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        countryCode: z.string().default('DK'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({})),
}
