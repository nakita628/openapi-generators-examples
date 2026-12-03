import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema,
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
} from './components'

export const contract = {
  getAccidentStatsYear: oc
    .route({
      method: 'GET',
      path: '/AccidentStats/{year}',
      tags: ['AccidentStats'],
      summary: 'Gets all accident details for accidents occuring in the specified year',
    })
    .input(
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
  getAirQuality: oc
    .route({
      method: 'GET',
      path: '/AirQuality',
      tags: ['AirQuality'],
      summary: 'Gets air quality data feed',
    })
    .output(SystemObjectSchema),
  getBikePoint: oc
    .route({
      method: 'GET',
      path: '/BikePoint',
      tags: ['BikePoint'],
      summary:
        'Gets all bike point locations. The Place object has an addtionalProperties array which contains the nbBikes, nbDocks and nbSpaces\r\n            numbers which give the status of the BikePoint. A mismatch in these numbers i.e. nbDocks - (nbBikes + nbSpaces) != 0 indicates broken docks.',
    })
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getBikePointSearch: oc
    .route({
      method: 'GET',
      path: '/BikePoint/Search',
      tags: ['BikePoint'],
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
    })
    .input(z.object({ query: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getBikePointId: oc
    .route({
      method: 'GET',
      path: '/BikePoint/{id}',
      tags: ['BikePoint'],
      summary: 'Gets the bike point with the given id.',
    })
    .input(z.object({ id: z.string() }))
    .output(TflApiPresentationEntitiesPlaceSchema),
  getCabwiseSearch: oc
    .route({
      method: 'GET',
      path: '/Cabwise/search',
      tags: ['Cabwise'],
      summary: 'Gets taxis and minicabs contact information',
    })
    .input(
      z.object({
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        lon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        optype: z.string().exactOptional(),
        wc: z.string().exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        legacyFormat: z.stringbool().exactOptional(),
        forceXml: z.stringbool().exactOptional(),
        twentyFourSevenOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(SystemObjectSchema),
  getJourneyJourneyResultsFromToTo: oc
    .route({
      method: 'GET',
      path: '/Journey/JourneyResults/{from}/to/{to}',
      tags: ['Journey'],
      summary: 'Perform a Journey Planner search from the parameters specified in simple types',
    })
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        via: z.string().exactOptional(),
        nationalSearch: z.stringbool().exactOptional(),
        date: z.string().exactOptional(),
        time: z.string().exactOptional(),
        timeIs: z.enum(['Arriving', 'Departing']).exactOptional(),
        journeyPreference: z
          .enum(['LeastInterchange', 'LeastTime', 'LeastWalking'])
          .exactOptional(),
        mode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        accessibilityPreference: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          )
          .exactOptional(),
        fromName: z.string().exactOptional(),
        toName: z.string().exactOptional(),
        viaName: z.string().exactOptional(),
        maxTransferMinutes: z.string().exactOptional(),
        maxWalkingMinutes: z.string().exactOptional(),
        walkingSpeed: z.enum(['Slow', 'Average', 'Fast']).exactOptional(),
        cyclePreference: z
          .enum(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire'])
          .exactOptional(),
        adjustment: z.string().exactOptional(),
        bikeProficiency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Easy', 'Moderate', 'Fast'])),
          )
          .exactOptional(),
        alternativeCycle: z.stringbool().exactOptional(),
        alternativeWalking: z.stringbool().exactOptional(),
        applyHtmlMarkup: z.stringbool().exactOptional(),
        useMultiModalCall: z.stringbool().exactOptional(),
        walkingOptimization: z.stringbool().exactOptional(),
        taxiOnlyTrip: z.stringbool().exactOptional(),
        routeBetweenEntrances: z.stringbool().exactOptional(),
        useRealTimeLiveArrivals: z.stringbool().exactOptional(),
        calcOneDirection: z.stringbool().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
  getJourneyMetaModes: oc
    .route({
      method: 'GET',
      path: '/Journey/Meta/Modes',
      tags: ['Journey'],
      summary: 'Gets a list of all of the available journey planner modes',
    })
    .output(z.array(TflApiPresentationEntitiesModeSchema)),
  getLineMetaDisruptionCategories: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/DisruptionCategories',
      tags: ['Line'],
      summary: 'Gets a list of valid disruption categories',
    })
    .output(z.array(z.string())),
  getLineMetaModes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Modes',
      tags: ['Line'],
      summary: 'Gets a list of valid modes',
    })
    .output(z.array(TflApiPresentationEntitiesModeSchema)),
  getLineMetaServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/ServiceTypes',
      tags: ['Line'],
      summary: 'Gets a list of valid ServiceTypes to filter on',
    })
    .output(z.array(z.string())),
  getLineMetaSeverity: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Severity',
      tags: ['Line'],
      summary: 'Gets a list of valid severity codes',
    })
    .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
  getLineModeModes: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}',
      tags: ['Line'],
      summary: 'Gets lines that serve the given modes.',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineModeModesDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for all lines of the given modes.',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptionSchema)),
  getLineModeModesRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Route',
      tags: ['Line'],
      summary:
        'Gets all lines and their valid routes for given modes, including the name and id of the originating and terminating stops for each route',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineModeModesStatus: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for all lines for the given modes',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        detail: z.stringbool().exactOptional(),
        severityLevel: z.string().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for all lines, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      z.object({
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineSearchQuery: oc
    .route({
      method: 'GET',
      path: '/Line/Search/{query}',
      tags: ['Line'],
      summary: 'Search for lines or routes matching the query string',
    })
    .input(
      z.object({
        query: z.string(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSearchResponseSchema),
  getLineStatusSeverity: oc
    .route({
      method: 'GET',
      path: '/Line/Status/{severity}',
      tags: ['Line'],
      summary:
        'Gets the line status for all lines with a given severity\r\n            A list of valid severity codes can be obtained from a call to Line/Meta/Severity',
    })
    .input(
      z.object({
        severity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineIds: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}',
      tags: ['Line'],
      summary: 'Gets lines that match the specified line ids.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsArrivalsStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Arrivals/{stopPointId}',
      tags: ['Line'],
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        stopPointId: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']).exactOptional(),
        destinationStationId: z.string().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPredictionSchema)),
  getLineIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for the given line ids',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptionSchema)),
  getLineIdsRoute: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for given line ids, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        detail: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsStatusStartDateToEndDate: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status/{StartDate}/to/{EndDate}',
      tags: ['Line'],
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        StartDate: z.string(),
        EndDate: z.string(),
        detail: z.stringbool().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        'dateRange.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRange.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdRouteSequenceDirection: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Route/Sequence/{direction}',
      tags: ['Line'],
      summary:
        'Gets all valid routes for given line id, including the sequence of stops on each route.',
    })
    .input(
      z.object({
        id: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
        excludeCrowding: z.stringbool().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSequenceSchema),
  getLineIdStopPoints: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/StopPoints',
      tags: ['Line'],
      summary: 'Gets a list of the stations that serve the given line id',
    })
    .input(
      z.object({
        id: z.string(),
        tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getLineIdTimetableFromStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}',
      tags: ['Line'],
      summary: 'Gets the timetable for a specified station on the give line',
    })
    .input(z.object({ fromStopPointId: z.string(), id: z.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getLineIdTimetableFromStopPointIdToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
      tags: ['Line'],
      summary:
        'Gets the timetable for a specified station on the give line with specified destination',
    })
    .input(z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getModeActiveServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Mode/ActiveServiceTypes',
      tags: ['Mode'],
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
    })
    .output(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
  getModeModeArrivals: oc
    .route({
      method: 'GET',
      path: '/Mode/{mode}/Arrivals',
      tags: ['Mode'],
      summary: 'Gets the next arrival predictions for all stops of a given mode',
    })
    .input(
      z.object({
        mode: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPredictionSchema)),
  getOccupancyBikePointsIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/BikePoints/{ids}',
      tags: ['Occupancy'],
      summary: 'Get the occupancy for bike points.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
  getOccupancyCarPark: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all car parks that have occupancy data',
    })
    .output(z.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
  getOccupancyCarParkId: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark/{id}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a car park with a given id',
    })
    .input(z.object({ id: z.string() }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema),
  getOccupancyChargeConnector: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all charge connectors',
    })
    .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
  getOccupancyChargeConnectorIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector/{ids}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
  getPlace: oc
    .route({
      method: 'GET',
      path: '/Place',
      tags: ['Place'],
      summary:
        'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
    })
    .input(
      z.object({
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeChildren: z.stringbool().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        activeOnly: z.stringbool().exactOptional(),
        numberOfPlacesToReturn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'placeGeo.swLat': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'placeGeo.swLon': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'placeGeo.neLat': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'placeGeo.neLon': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'placeGeo.lat': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'placeGeo.lon': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getPlaceAddressStreetsPostcode: oc
    .route({
      method: 'GET',
      path: '/Place/Address/Streets/{Postcode}',
      tags: ['Place'],
      summary: 'Gets the set of streets associated with a post code.',
    })
    .input(
      z.object({
        Postcode: z.string(),
        postcode: z.string(),
        'postcodeInput.postcode': z
          .string()
          .regex(
            /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
          )
          .exactOptional(),
      }),
    )
    .output(SystemObjectSchema),
  getPlaceMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Place/Meta/Categories',
      tags: ['Place'],
      summary: 'Gets a list of all of the available place property categories and keys.',
    })
    .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema)),
  getPlaceMetaPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Meta/PlaceTypes',
      tags: ['Place'],
      summary: 'Gets a list of the available types of Place.',
    })
    .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema)),
  getPlaceSearch: oc
    .route({
      method: 'GET',
      path: '/Place/Search',
      tags: ['Place'],
      summary: 'Gets all places that matches the given query',
    })
    .input(
      z.object({
        name: z.string(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceTypeTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Type/{types}',
      tags: ['Place'],
      summary: 'Gets all places of a given type',
    })
    .input(
      z.object({
        types: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        activeOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceId: oc
    .route({
      method: 'GET',
      path: '/Place/{id}',
      tags: ['Place'],
      summary: 'Gets the place with the given id.',
    })
    .input(z.object({ id: z.string(), includeChildren: z.stringbool().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceTypeAtLatLon: oc
    .route({
      method: 'GET',
      path: '/Place/{type}/At/{Lat}/{Lon}',
      tags: ['Place'],
      summary:
        'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
    })
    .input(
      z.object({
        type: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        Lat: z.string(),
        Lon: z.string(),
        lat: z.string(),
        lon: z.string(),
        'location.lat': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'location.lon': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(SystemObjectSchema),
  getPlaceTypeOverlayZLatLonWidthHeight: oc
    .route({
      method: 'GET',
      path: '/Place/{type}/overlay/{z}/{Lat}/{Lon}/{width}/{height}',
      tags: ['Place'],
      summary: 'Gets the place overlay for a given set of co-ordinates and a given width/height.',
    })
    .input(
      z.object({
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        type: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        height: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        Lat: z.string(),
        Lon: z.string(),
        lat: z.string(),
        lon: z.string(),
        'location.lat': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'location.lon': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(SystemObjectSchema),
  getRoad: oc
    .route({
      method: 'GET',
      path: '/Road',
      tags: ['Road'],
      summary: 'Gets all roads managed by TfL',
    })
    .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getRoadMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Categories',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption categories',
    })
    .output(z.array(z.string())),
  getRoadMetaSeverities: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Severities',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption severity codes',
    })
    .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
  getRoadAllDisruptionDisruptionIds: oc
    .route({
      method: 'GET',
      path: '/Road/all/Disruption/{disruptionIds}',
      tags: ['Road'],
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
    })
    .input(
      z.object({
        disruptionIds: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        stripContent: z.stringbool().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesRoadDisruptionSchema),
  getRoadAllStreetDisruption: oc
    .route({
      method: 'GET',
      path: '/Road/all/Street/Disruption',
      tags: ['Road'],
      summary:
        'Gets a list of disrupted streets. If no date filters are provided, current disruptions are returned.',
    })
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    )
    .output(SystemObjectSchema),
  getRoadIds: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}',
      tags: ['Road'],
      summary: 'Gets the road with the specified id (e.g. A1)',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getRoadIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Disruption',
      tags: ['Road'],
      summary: 'Get active disruptions, filtered by road ids',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        stripContent: z.stringbool().exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        closures: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
  getRoadIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Status',
      tags: ['Road'],
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/Search',
      tags: ['Search'],
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
    })
    .input(z.object({ query: z.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchBusSchedules: oc
    .route({
      method: 'GET',
      path: '/Search/BusSchedules',
      tags: ['Search'],
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
    })
    .input(z.object({ query: z.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Categories',
      tags: ['Search'],
      summary: 'Gets the available search categories.',
    })
    .output(z.array(z.string())),
  getSearchMetaSearchProviders: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/SearchProviders',
      tags: ['Search'],
      summary: 'Gets the available searchProvider names.',
    })
    .output(z.array(z.string())),
  getSearchMetaSorts: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Sorts',
      tags: ['Search'],
      summary: 'Gets the available sorting options.',
    })
    .output(z.array(z.string())),
  getStopPoint: oc
    .route({
      method: 'GET',
      path: '/StopPoint',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
    })
    .input(
      z.object({
        stopTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        useStopPointHierarchy: z.stringbool().exactOptional(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        returnLines: z.stringbool().exactOptional(),
        'location.lat': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'location.lon': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema),
  getStopPointMetaCategories: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/Categories',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint additional information categories',
    })
    .output(z.array(TflApiPresentationEntitiesStopPointCategorySchema)),
  getStopPointMetaModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/Modes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint modes',
    })
    .output(z.array(TflApiPresentationEntitiesModeSchema)),
  getStopPointMetaStopTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/StopTypes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint types',
    })
    .output(z.array(z.string())),
  getStopPointModeModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Mode/{modes}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema),
  getStopPointModeModesDisruption: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Mode/{modes}/Disruption',
      tags: ['StopPoint'],
      summary: 'Gets a distinct list of disrupted stop points for the given modes',
    })
    .input(
      z.object({
        modes: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        includeRouteBlockedStops: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
  getStopPointSearch: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Search',
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
    })
    .input(
      z.object({
        query: z.string(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        faresOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeHubs: z.stringbool().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getStopPointSearchQuery: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Search/{query}',
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
    })
    .input(
      z.object({
        query: z.string(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        faresOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeHubs: z.stringbool().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getStopPointServiceTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/ServiceTypes',
      tags: ['StopPoint'],
      summary: 'Gets the service types for a given stoppoint',
    })
    .input(
      z.object({
        id: z.string(),
        lineIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
  getStopPointSmsId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Sms/{id}',
      tags: ['StopPoint'],
      summary: 'Gets a StopPoint for a given sms code.',
    })
    .input(z.object({ id: z.string(), output: z.string().exactOptional() }))
    .output(SystemObjectSchema),
  getStopPointTypeTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}',
      tags: ['StopPoint'],
      summary: 'Gets all stop points of a given type',
    })
    .input(
      z.object({
        types: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointTypeTypesPagePage: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}/page/{page}',
      tags: ['StopPoint'],
      summary: 'Gets all the stop points of given type(s) with a page number',
    })
    .input(
      z.object({
        types: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIds: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        includeCrowdingData: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}/Disruption',
      tags: ['StopPoint'],
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        getFamily: z.stringbool().exactOptional(),
        includeRouteBlockedStops: z.stringbool().exactOptional(),
        flattenResponse: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
  getStopPointIdArrivalDepartures: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/ArrivalDepartures',
      tags: ['StopPoint'],
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
    })
    .input(
      z.object({
        id: z.string(),
        lineIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
  getStopPointIdArrivals: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Arrivals',
      tags: ['StopPoint'],
      summary: 'Gets the list of arrival predictions for the given stop point id',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPredictionSchema)),
  getStopPointIdCanReachOnLineLineId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/CanReachOnLine/{lineId}',
      tags: ['StopPoint'],
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
    })
    .input(
      z.object({
        id: z.string(),
        lineId: z.string(),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdCrowdingLine: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Crowding/{line}',
      tags: ['StopPoint'],
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
    })
    .input(
      z.object({
        id: z.string(),
        line: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdDirectionToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/DirectionTo/{toStopPointId}',
      tags: ['StopPoint'],
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
    })
    .input(
      z.object({ id: z.string(), toStopPointId: z.string(), lineId: z.string().exactOptional() }),
    )
    .output(z.string()),
  getStopPointIdRoute: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Route',
      tags: ['StopPoint'],
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
    })
    .input(
      z.object({
        id: z.string(),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
  getStopPointIdPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/placeTypes',
      tags: ['StopPoint'],
      summary: 'Get a list of places corresponding to a given id and place types.',
    })
    .input(
      z.object({
        id: z.string(),
        placeTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getStopPointStopPointIdCarParks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/CarParks',
      tags: ['StopPoint'],
      summary: 'Get car parks corresponding to the given stop point id.',
    })
    .input(z.object({ stopPointId: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getStopPointStopPointIdTaxiRanks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/TaxiRanks',
      tags: ['StopPoint'],
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
    })
    .input(z.object({ stopPointId: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema)),
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    oc
      .route({
        method: 'GET',
        path: '/TravelTimes/compareOverlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
      })
      .input(
        z.object({
          z: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          pinLat: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          pinLon: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          mapCenterLat: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          mapCenterLon: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          width: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          height: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          scenarioTitle: z.string(),
          timeOfDayId: z.string(),
          modeId: z.string(),
          direction: z.enum(['Average', 'From', 'To']),
          travelTimeInterval: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          compareType: z.string(),
          compareValue: z.string(),
        }),
      )
      .output(SystemObjectSchema),
  getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    oc
      .route({
        method: 'GET',
        path: '/TravelTimes/overlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
      })
      .input(
        z.object({
          z: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          pinLat: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          pinLon: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          mapCenterLat: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          mapCenterLon: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          width: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          height: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          scenarioTitle: z.string(),
          timeOfDayId: z.string(),
          modeId: z.string(),
          direction: z.enum(['Average', 'From', 'To']),
          travelTimeInterval: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        }),
      )
      .output(SystemObjectSchema),
  getVehicleIdsArrivals: oc
    .route({
      method: 'GET',
      path: '/Vehicle/{ids}/Arrivals',
      tags: ['Vehicle'],
      summary: "Gets the predictions for a given list of vehicle Id's.",
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPredictionSchema)),
}
