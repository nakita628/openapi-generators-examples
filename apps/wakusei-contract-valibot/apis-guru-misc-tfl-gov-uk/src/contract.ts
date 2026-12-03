import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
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
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getBikePointSearch: oc
    .route({
      method: 'GET',
      path: '/BikePoint/Search',
      tags: ['BikePoint'],
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
    })
    .input(v.object({ query: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getBikePointId: oc
    .route({
      method: 'GET',
      path: '/BikePoint/{id}',
      tags: ['BikePoint'],
      summary: 'Gets the bike point with the given id.',
    })
    .input(v.object({ id: v.string() }))
    .output(TflApiPresentationEntitiesPlaceSchema),
  getCabwiseSearch: oc
    .route({
      method: 'GET',
      path: '/Cabwise/search',
      tags: ['Cabwise'],
      summary: 'Gets taxis and minicabs contact information',
    })
    .input(
      v.object({
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        optype: v.optional(v.string()),
        wc: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        name: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        legacyFormat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        forceXml: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        twentyFourSevenOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        from: v.string(),
        to: v.string(),
        via: v.optional(v.string()),
        nationalSearch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        date: v.optional(v.string()),
        time: v.optional(v.string()),
        timeIs: v.optional(v.picklist(['Arriving', 'Departing'])),
        journeyPreference: v.optional(
          v.picklist(['LeastInterchange', 'LeastTime', 'LeastWalking']),
        ),
        mode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        accessibilityPreference: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          ),
        ),
        fromName: v.optional(v.string()),
        toName: v.optional(v.string()),
        viaName: v.optional(v.string()),
        maxTransferMinutes: v.optional(v.string()),
        maxWalkingMinutes: v.optional(v.string()),
        walkingSpeed: v.optional(v.picklist(['Slow', 'Average', 'Fast'])),
        cyclePreference: v.optional(
          v.picklist(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire']),
        ),
        adjustment: v.optional(v.string()),
        bikeProficiency: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Easy', 'Moderate', 'Fast'])),
          ),
        ),
        alternativeCycle: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        alternativeWalking: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        applyHtmlMarkup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useMultiModalCall: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        walkingOptimization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        taxiOnlyTrip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        routeBetweenEntrances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useRealTimeLiveArrivals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        calcOneDirection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .output(v.array(TflApiPresentationEntitiesModeSchema)),
  getLineMetaDisruptionCategories: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/DisruptionCategories',
      tags: ['Line'],
      summary: 'Gets a list of valid disruption categories',
    })
    .output(v.array(v.string())),
  getLineMetaModes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Modes',
      tags: ['Line'],
      summary: 'Gets a list of valid modes',
    })
    .output(v.array(TflApiPresentationEntitiesModeSchema)),
  getLineMetaServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/ServiceTypes',
      tags: ['Line'],
      summary: 'Gets a list of valid ServiceTypes to filter on',
    })
    .output(v.array(v.string())),
  getLineMetaSeverity: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Severity',
      tags: ['Line'],
      summary: 'Gets a list of valid severity codes',
    })
    .output(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
  getLineModeModes: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}',
      tags: ['Line'],
      summary: 'Gets lines that serve the given modes.',
    })
    .input(
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineModeModesDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for all lines of the given modes.',
    })
    .input(
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptionSchema)),
  getLineModeModesRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Route',
      tags: ['Line'],
      summary:
        'Gets all lines and their valid routes for given modes, including the name and id of the originating and terminating stops for each route',
    })
    .input(
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineModeModesStatus: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for all lines for the given modes',
    })
    .input(
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        severityLevel: v.optional(v.string()),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for all lines, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      v.object({
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineSearchQuery: oc
    .route({
      method: 'GET',
      path: '/Line/Search/{query}',
      tags: ['Line'],
      summary: 'Search for lines or routes matching the query string',
    })
    .input(
      v.object({
        query: v.string(),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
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
      v.object({
        severity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineIds: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}',
      tags: ['Line'],
      summary: 'Gets lines that match the specified line ids.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsArrivalsStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Arrivals/{stopPointId}',
      tags: ['Line'],
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        stopPointId: v.string(),
        direction: v.optional(v.picklist(['inbound', 'outbound', 'all'])),
        destinationStationId: v.optional(v.string()),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPredictionSchema)),
  getLineIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for the given line ids',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptionSchema)),
  getLineIdsRoute: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for given line ids, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdsStatusStartDateToEndDate: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status/{StartDate}/to/{EndDate}',
      tags: ['Line'],
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        StartDate: v.string(),
        EndDate: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startDate: v.string(),
        endDate: v.string(),
        'dateRange.startDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'dateRange.endDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema)),
  getLineIdRouteSequenceDirection: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Route/Sequence/{direction}',
      tags: ['Line'],
      summary:
        'Gets all valid routes for given line id, including the sequence of stops on each route.',
    })
    .input(
      v.object({
        id: v.string(),
        direction: v.picklist(['inbound', 'outbound', 'all']),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
        excludeCrowding: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        id: v.string(),
        tflOperatedNationalRailStationsOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getLineIdTimetableFromStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}',
      tags: ['Line'],
      summary: 'Gets the timetable for a specified station on the give line',
    })
    .input(v.object({ fromStopPointId: v.string(), id: v.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getLineIdTimetableFromStopPointIdToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
      tags: ['Line'],
      summary:
        'Gets the timetable for a specified station on the give line with specified destination',
    })
    .input(v.object({ fromStopPointId: v.string(), id: v.string(), toStopPointId: v.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getModeActiveServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Mode/ActiveServiceTypes',
      tags: ['Mode'],
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
    })
    .output(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
  getModeModeArrivals: oc
    .route({
      method: 'GET',
      path: '/Mode/{mode}/Arrivals',
      tags: ['Mode'],
      summary: 'Gets the next arrival predictions for all stops of a given mode',
    })
    .input(
      v.object({
        mode: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPredictionSchema)),
  getOccupancyBikePointsIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/BikePoints/{ids}',
      tags: ['Occupancy'],
      summary: 'Get the occupancy for bike points.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
  getOccupancyCarPark: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all car parks that have occupancy data',
    })
    .output(v.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
  getOccupancyCarParkId: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark/{id}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a car park with a given id',
    })
    .input(v.object({ id: v.string() }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema),
  getOccupancyChargeConnector: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all charge connectors',
    })
    .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
  getOccupancyChargeConnectorIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector/{ids}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
  getPlace: oc
    .route({
      method: 'GET',
      path: '/Place',
      tags: ['Place'],
      summary:
        'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
    })
    .input(
      v.object({
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeChildren: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        activeOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        numberOfPlacesToReturn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'placeGeo.swLat': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'placeGeo.swLon': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'placeGeo.neLat': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'placeGeo.neLon': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'placeGeo.lat': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'placeGeo.lon': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getPlaceAddressStreetsPostcode: oc
    .route({
      method: 'GET',
      path: '/Place/Address/Streets/{Postcode}',
      tags: ['Place'],
      summary: 'Gets the set of streets associated with a post code.',
    })
    .input(
      v.object({
        Postcode: v.string(),
        postcode: v.string(),
        'postcodeInput.postcode': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
            ),
          ),
        ),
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
    .output(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
  getPlaceMetaPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Meta/PlaceTypes',
      tags: ['Place'],
      summary: 'Gets a list of the available types of Place.',
    })
    .output(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
  getPlaceSearch: oc
    .route({
      method: 'GET',
      path: '/Place/Search',
      tags: ['Place'],
      summary: 'Gets all places that matches the given query',
    })
    .input(
      v.object({
        name: v.string(),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceTypeTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Type/{types}',
      tags: ['Place'],
      summary: 'Gets all places of a given type',
    })
    .input(
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        activeOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceId: oc
    .route({
      method: 'GET',
      path: '/Place/{id}',
      tags: ['Place'],
      summary: 'Gets the place with the given id.',
    })
    .input(
      v.object({
        id: v.string(),
        includeChildren: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getPlaceTypeAtLatLon: oc
    .route({
      method: 'GET',
      path: '/Place/{type}/At/{Lat}/{Lon}',
      tags: ['Place'],
      summary:
        'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
    })
    .input(
      v.object({
        type: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        Lat: v.string(),
        Lon: v.string(),
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        type: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        Lat: v.string(),
        Lon: v.string(),
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
    .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getRoadMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Categories',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption categories',
    })
    .output(v.array(v.string())),
  getRoadMetaSeverities: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Severities',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption severity codes',
    })
    .output(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
  getRoadAllDisruptionDisruptionIds: oc
    .route({
      method: 'GET',
      path: '/Road/all/Disruption/{disruptionIds}',
      tags: ['Road'],
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
    })
    .input(
      v.object({
        disruptionIds: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        stripContent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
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
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getRoadIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Disruption',
      tags: ['Road'],
      summary: 'Get active disruptions, filtered by road ids',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        stripContent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        severities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        closures: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
  getRoadIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Status',
      tags: ['Road'],
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'dateRangeNullable.startDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'dateRangeNullable.endDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema)),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/Search',
      tags: ['Search'],
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
    })
    .input(v.object({ query: v.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchBusSchedules: oc
    .route({
      method: 'GET',
      path: '/Search/BusSchedules',
      tags: ['Search'],
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
    })
    .input(v.object({ query: v.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Categories',
      tags: ['Search'],
      summary: 'Gets the available search categories.',
    })
    .output(v.array(v.string())),
  getSearchMetaSearchProviders: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/SearchProviders',
      tags: ['Search'],
      summary: 'Gets the available searchProvider names.',
    })
    .output(v.array(v.string())),
  getSearchMetaSorts: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Sorts',
      tags: ['Search'],
      summary: 'Gets the available sorting options.',
    })
    .output(v.array(v.string())),
  getStopPoint: oc
    .route({
      method: 'GET',
      path: '/StopPoint',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
    })
    .input(
      v.object({
        stopTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        useStopPointHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        returnLines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
    .output(v.array(TflApiPresentationEntitiesStopPointCategorySchema)),
  getStopPointMetaModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/Modes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint modes',
    })
    .output(v.array(TflApiPresentationEntitiesModeSchema)),
  getStopPointMetaStopTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/StopTypes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint types',
    })
    .output(v.array(v.string())),
  getStopPointModeModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Mode/{modes}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
    })
    .input(
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        includeRouteBlockedStops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
  getStopPointSearch: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Search',
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
    })
    .input(
      v.object({
        query: v.string(),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        faresOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        lines: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeHubs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tflOperatedNationalRailStationsOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        query: v.string(),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        faresOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        lines: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeHubs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tflOperatedNationalRailStationsOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        id: v.string(),
        lineIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
  getStopPointSmsId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Sms/{id}',
      tags: ['StopPoint'],
      summary: 'Gets a StopPoint for a given sms code.',
    })
    .input(v.object({ id: v.string(), output: v.optional(v.string()) }))
    .output(SystemObjectSchema),
  getStopPointTypeTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}',
      tags: ['StopPoint'],
      summary: 'Gets all stop points of a given type',
    })
    .input(
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointTypeTypesPagePage: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}/page/{page}',
      tags: ['StopPoint'],
      summary: 'Gets all the stop points of given type(s) with a page number',
    })
    .input(
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIds: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        includeCrowdingData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}/Disruption',
      tags: ['StopPoint'],
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        getFamily: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeRouteBlockedStops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        flattenResponse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
  getStopPointIdArrivalDepartures: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/ArrivalDepartures',
      tags: ['StopPoint'],
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
    })
    .input(
      v.object({
        id: v.string(),
        lineIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
  getStopPointIdArrivals: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Arrivals',
      tags: ['StopPoint'],
      summary: 'Gets the list of arrival predictions for the given stop point id',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPredictionSchema)),
  getStopPointIdCanReachOnLineLineId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/CanReachOnLine/{lineId}',
      tags: ['StopPoint'],
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
    })
    .input(
      v.object({
        id: v.string(),
        lineId: v.string(),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdCrowdingLine: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Crowding/{line}',
      tags: ['StopPoint'],
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
    })
    .input(
      v.object({
        id: v.string(),
        line: v.string(),
        direction: v.picklist(['inbound', 'outbound', 'all']),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema)),
  getStopPointIdDirectionToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/DirectionTo/{toStopPointId}',
      tags: ['StopPoint'],
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
    })
    .input(v.object({ id: v.string(), toStopPointId: v.string(), lineId: v.optional(v.string()) }))
    .output(v.string()),
  getStopPointIdRoute: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Route',
      tags: ['StopPoint'],
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
    })
    .input(
      v.object({
        id: v.string(),
        serviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
  getStopPointIdPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/placeTypes',
      tags: ['StopPoint'],
      summary: 'Get a list of places corresponding to a given id and place types.',
    })
    .input(
      v.object({
        id: v.string(),
        placeTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getStopPointStopPointIdCarParks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/CarParks',
      tags: ['StopPoint'],
      summary: 'Get car parks corresponding to the given stop point id.',
    })
    .input(v.object({ stopPointId: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getStopPointStopPointIdTaxiRanks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/TaxiRanks',
      tags: ['StopPoint'],
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
    })
    .input(v.object({ stopPointId: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema)),
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    oc
      .route({
        method: 'GET',
        path: '/TravelTimes/compareOverlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
      })
      .input(
        v.object({
          z: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pinLat: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          pinLon: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          mapCenterLat: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          mapCenterLon: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          scenarioTitle: v.string(),
          timeOfDayId: v.string(),
          modeId: v.string(),
          direction: v.picklist(['Average', 'From', 'To']),
          travelTimeInterval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          compareType: v.string(),
          compareValue: v.string(),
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
        v.object({
          z: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pinLat: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          pinLon: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          mapCenterLat: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          mapCenterLon: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          scenarioTitle: v.string(),
          timeOfDayId: v.string(),
          modeId: v.string(),
          direction: v.picklist(['Average', 'From', 'To']),
          travelTimeInterval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPredictionSchema)),
}
