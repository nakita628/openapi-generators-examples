import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array()),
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
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getBikePointSearch: oc
    .route({
      method: 'GET',
      path: '/BikePoint/Search',
      tags: ['BikePoint'],
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
    })
    .input(type({ query: type('string') }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getBikePointId: oc
    .route({
      method: 'GET',
      path: '/BikePoint/{id}',
      tags: ['BikePoint'],
      summary: 'Gets the bike point with the given id.',
    })
    .input(type({ id: type('string') }))
    .output(TflApiPresentationEntitiesPlaceSchema),
  getCabwiseSearch: oc
    .route({
      method: 'GET',
      path: '/Cabwise/search',
      tags: ['Cabwise'],
      summary: 'Gets taxis and minicabs contact information',
    })
    .input(
      type({
        lat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        lon: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'optype?': type('string'),
        'wc?': type('string'),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'legacyFormat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forceXml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'twentyFourSevenOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        from: type('string'),
        to: type('string'),
        'via?': type('string'),
        'nationalSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': type('string'),
        'time?': type('string'),
        'timeIs?': type("'Arriving' | 'Departing'"),
        'journeyPreference?': type("'LeastInterchange' | 'LeastTime' | 'LeastWalking'"),
        'mode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'accessibilityPreference?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'NoRequirements' | 'NoSolidStairs' | 'NoEscalators' | 'NoElevators' | 'StepFreeToVehicle' | 'StepFreeToPlatform'",
          ).array(),
        ),
        'fromName?': type('string'),
        'toName?': type('string'),
        'viaName?': type('string'),
        'maxTransferMinutes?': type('string'),
        'maxWalkingMinutes?': type('string'),
        'walkingSpeed?': type("'Slow' | 'Average' | 'Fast'"),
        'cyclePreference?': type(
          "'None' | 'LeaveAtStation' | 'TakeOnTransport' | 'AllTheWay' | 'CycleHire'",
        ),
        'adjustment?': type('string'),
        'bikeProficiency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Easy' | 'Moderate' | 'Fast'").array(),
        ),
        'alternativeCycle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternativeWalking?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'applyHtmlMarkup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'useMultiModalCall?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'walkingOptimization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'taxiOnlyTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'routeBetweenEntrances?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'useRealTimeLiveArrivals?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'calcOneDirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type(TflApiPresentationEntitiesModeSchema).array()),
  getLineMetaDisruptionCategories: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/DisruptionCategories',
      tags: ['Line'],
      summary: 'Gets a list of valid disruption categories',
    })
    .output(type('string[]')),
  getLineMetaModes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Modes',
      tags: ['Line'],
      summary: 'Gets a list of valid modes',
    })
    .output(type(TflApiPresentationEntitiesModeSchema).array()),
  getLineMetaServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/ServiceTypes',
      tags: ['Line'],
      summary: 'Gets a list of valid ServiceTypes to filter on',
    })
    .output(type('string[]')),
  getLineMetaSeverity: oc
    .route({
      method: 'GET',
      path: '/Line/Meta/Severity',
      tags: ['Line'],
      summary: 'Gets a list of valid severity codes',
    })
    .output(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
  getLineModeModes: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}',
      tags: ['Line'],
      summary: 'Gets lines that serve the given modes.',
    })
    .input(
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineModeModesDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for all lines of the given modes.',
    })
    .input(
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesDisruptionSchema).array()),
  getLineModeModesRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Route',
      tags: ['Line'],
      summary:
        'Gets all lines and their valid routes for given modes, including the name and id of the originating and terminating stops for each route',
    })
    .input(
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineModeModesStatus: oc
    .route({
      method: 'GET',
      path: '/Line/Mode/{modes}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for all lines for the given modes',
    })
    .input(
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severityLevel?': type('string'),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineRoute: oc
    .route({
      method: 'GET',
      path: '/Line/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for all lines, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      type({
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineSearchQuery: oc
    .route({
      method: 'GET',
      path: '/Line/Search/{query}',
      tags: ['Line'],
      summary: 'Search for lines or routes matching the query string',
    })
    .input(
      type({
        query: type('string'),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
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
      type({
        severity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineIds: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}',
      tags: ['Line'],
      summary: 'Gets lines that match the specified line ids.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineIdsArrivalsStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Arrivals/{stopPointId}',
      tags: ['Line'],
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        stopPointId: type('string'),
        'direction?': type("'inbound' | 'outbound' | 'all'"),
        'destinationStationId?': type('string'),
      }),
    )
    .output(type(TflApiPresentationEntitiesPredictionSchema).array()),
  getLineIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Disruption',
      tags: ['Line'],
      summary: 'Get disruptions for the given line ids',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesDisruptionSchema).array()),
  getLineIdsRoute: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Route',
      tags: ['Line'],
      summary:
        'Get all valid routes for given line ids, including the name and id of the originating and terminating stops for each route.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status',
      tags: ['Line'],
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineIdsStatusStartDateToEndDate: oc
    .route({
      method: 'GET',
      path: '/Line/{ids}/Status/{StartDate}/to/{EndDate}',
      tags: ['Line'],
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        StartDate: type('string'),
        EndDate: type('string'),
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        startDate: type('string'),
        endDate: type('string'),
        'dateRange.startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateRange.endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array()),
  getLineIdRouteSequenceDirection: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Route/Sequence/{direction}',
      tags: ['Line'],
      summary:
        'Gets all valid routes for given line id, including the sequence of stops on each route.',
    })
    .input(
      type({
        id: type('string'),
        direction: type("'inbound' | 'outbound' | 'all'"),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
        'excludeCrowding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getLineIdTimetableFromStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}',
      tags: ['Line'],
      summary: 'Gets the timetable for a specified station on the give line',
    })
    .input(type({ fromStopPointId: type('string'), id: type('string') }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getLineIdTimetableFromStopPointIdToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
      tags: ['Line'],
      summary:
        'Gets the timetable for a specified station on the give line with specified destination',
    })
    .input(
      type({ fromStopPointId: type('string'), id: type('string'), toStopPointId: type('string') }),
    )
    .output(TflApiPresentationEntitiesTimetableResponseSchema),
  getModeActiveServiceTypes: oc
    .route({
      method: 'GET',
      path: '/Mode/ActiveServiceTypes',
      tags: ['Mode'],
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
    })
    .output(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()),
  getModeModeArrivals: oc
    .route({
      method: 'GET',
      path: '/Mode/{mode}/Arrivals',
      tags: ['Mode'],
      summary: 'Gets the next arrival predictions for all stops of a given mode',
    })
    .input(
      type({
        mode: type('string'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TflApiPresentationEntitiesPredictionSchema).array()),
  getOccupancyBikePointsIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/BikePoints/{ids}',
      tags: ['Occupancy'],
      summary: 'Get the occupancy for bike points.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesBikePointOccupancySchema).array()),
  getOccupancyCarPark: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all car parks that have occupancy data',
    })
    .output(type(TflApiPresentationEntitiesCarParkOccupancySchema).array()),
  getOccupancyCarParkId: oc
    .route({
      method: 'GET',
      path: '/Occupancy/CarPark/{id}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a car park with a given id',
    })
    .input(type({ id: type('string') }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema),
  getOccupancyChargeConnector: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all charge connectors',
    })
    .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array()),
  getOccupancyChargeConnectorIds: oc
    .route({
      method: 'GET',
      path: '/Occupancy/ChargeConnector/{ids}',
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array()),
  getPlace: oc
    .route({
      method: 'GET',
      path: '/Place',
      tags: ['Place'],
      summary:
        'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
    })
    .input(
      type({
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'numberOfPlacesToReturn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'placeGeo.swLat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.swLon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.neLat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.neLon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.lat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.lon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getPlaceAddressStreetsPostcode: oc
    .route({
      method: 'GET',
      path: '/Place/Address/Streets/{Postcode}',
      tags: ['Place'],
      summary: 'Gets the set of streets associated with a post code.',
    })
    .input(
      type({
        Postcode: type('string'),
        postcode: type('string'),
        'postcodeInput.postcode?': type('string').and(
          /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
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
    .output(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
  getPlaceMetaPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Meta/PlaceTypes',
      tags: ['Place'],
      summary: 'Gets a list of the available types of Place.',
    })
    .output(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
  getPlaceSearch: oc
    .route({
      method: 'GET',
      path: '/Place/Search',
      tags: ['Place'],
      summary: 'Gets all places that matches the given query',
    })
    .input(
      type({
        name: type('string'),
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getPlaceTypeTypes: oc
    .route({
      method: 'GET',
      path: '/Place/Type/{types}',
      tags: ['Place'],
      summary: 'Gets all places of a given type',
    })
    .input(
      type({
        types: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getPlaceId: oc
    .route({
      method: 'GET',
      path: '/Place/{id}',
      tags: ['Place'],
      summary: 'Gets the place with the given id.',
    })
    .input(
      type({
        id: type('string'),
        'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getPlaceTypeAtLatLon: oc
    .route({
      method: 'GET',
      path: '/Place/{type}/At/{Lat}/{Lon}',
      tags: ['Place'],
      summary:
        'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
    })
    .input(
      type({
        type: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        Lat: type('string'),
        Lon: type('string'),
        lat: type('string'),
        lon: type('string'),
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        type: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        Lat: type('string'),
        Lon: type('string'),
        lat: type('string'),
        lon: type('string'),
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array()),
  getRoadMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Categories',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption categories',
    })
    .output(type('string[]')),
  getRoadMetaSeverities: oc
    .route({
      method: 'GET',
      path: '/Road/Meta/Severities',
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption severity codes',
    })
    .output(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
  getRoadAllDisruptionDisruptionIds: oc
    .route({
      method: 'GET',
      path: '/Road/all/Disruption/{disruptionIds}',
      tags: ['Road'],
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
    })
    .input(
      type({
        disruptionIds: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array()),
  getRoadIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Disruption',
      tags: ['Road'],
      summary: 'Get active disruptions, filtered by road ids',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severities?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'closures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesRoadDisruptionSchema).array()),
  getRoadIdsStatus: oc
    .route({
      method: 'GET',
      path: '/Road/{ids}/Status',
      tags: ['Road'],
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'dateRangeNullable.startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateRangeNullable.endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array()),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/Search',
      tags: ['Search'],
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
    })
    .input(type({ query: type('string') }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchBusSchedules: oc
    .route({
      method: 'GET',
      path: '/Search/BusSchedules',
      tags: ['Search'],
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
    })
    .input(type({ query: type('string') }))
    .output(TflApiPresentationEntitiesSearchResponseSchema),
  getSearchMetaCategories: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Categories',
      tags: ['Search'],
      summary: 'Gets the available search categories.',
    })
    .output(type('string[]')),
  getSearchMetaSearchProviders: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/SearchProviders',
      tags: ['Search'],
      summary: 'Gets the available searchProvider names.',
    })
    .output(type('string[]')),
  getSearchMetaSorts: oc
    .route({
      method: 'GET',
      path: '/Search/Meta/Sorts',
      tags: ['Search'],
      summary: 'Gets the available sorting options.',
    })
    .output(type('string[]')),
  getStopPoint: oc
    .route({
      method: 'GET',
      path: '/StopPoint',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
    })
    .input(
      type({
        stopTypes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'useStopPointHierarchy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'returnLines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    .output(type(TflApiPresentationEntitiesStopPointCategorySchema).array()),
  getStopPointMetaModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/Modes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint modes',
    })
    .output(type(TflApiPresentationEntitiesModeSchema).array()),
  getStopPointMetaStopTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Meta/StopTypes',
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint types',
    })
    .output(type('string[]')),
  getStopPointModeModes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Mode/{modes}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
    })
    .input(
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        modes: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'includeRouteBlockedStops?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
  getStopPointSearch: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Search',
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
    })
    .input(
      type({
        query: type('string'),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lines?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        query: type('string'),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lines?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        id: type('string'),
        'lineIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type(TflApiPresentationEntitiesLineServiceTypeSchema).array()),
  getStopPointSmsId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Sms/{id}',
      tags: ['StopPoint'],
      summary: 'Gets a StopPoint for a given sms code.',
    })
    .input(type({ id: type('string'), 'output?': type('string') }))
    .output(SystemObjectSchema),
  getStopPointTypeTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}',
      tags: ['StopPoint'],
      summary: 'Gets all stop points of a given type',
    })
    .input(
      type({
        types: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getStopPointTypeTypesPagePage: oc
    .route({
      method: 'GET',
      path: '/StopPoint/Type/{types}/page/{page}',
      tags: ['StopPoint'],
      summary: 'Gets all the stop points of given type(s) with a page number',
    })
    .input(
      type({
        types: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getStopPointIds: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}',
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'includeCrowdingData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getStopPointIdsDisruption: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{ids}/Disruption',
      tags: ['StopPoint'],
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
    })
    .input(
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'getFamily?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeRouteBlockedStops?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'flattenResponse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
  getStopPointIdArrivalDepartures: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/ArrivalDepartures',
      tags: ['StopPoint'],
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
    })
    .input(
      type({
        id: type('string'),
        lineIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type(TflApiPresentationEntitiesArrivalDepartureSchema).array()),
  getStopPointIdArrivals: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Arrivals',
      tags: ['StopPoint'],
      summary: 'Gets the list of arrival predictions for the given stop point id',
    })
    .input(type({ id: type('string') }))
    .output(type(TflApiPresentationEntitiesPredictionSchema).array()),
  getStopPointIdCanReachOnLineLineId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/CanReachOnLine/{lineId}',
      tags: ['StopPoint'],
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
    })
    .input(
      type({
        id: type('string'),
        lineId: type('string'),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getStopPointIdCrowdingLine: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Crowding/{line}',
      tags: ['StopPoint'],
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
    })
    .input(
      type({
        id: type('string'),
        line: type('string'),
        direction: type("'inbound' | 'outbound' | 'all'"),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array()),
  getStopPointIdDirectionToToStopPointId: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/DirectionTo/{toStopPointId}',
      tags: ['StopPoint'],
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
    })
    .input(type({ id: type('string'), toStopPointId: type('string'), 'lineId?': type('string') }))
    .output(type('string')),
  getStopPointIdRoute: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/Route',
      tags: ['StopPoint'],
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
    })
    .input(
      type({
        id: type('string'),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()),
  getStopPointIdPlaceTypes: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{id}/placeTypes',
      tags: ['StopPoint'],
      summary: 'Get a list of places corresponding to a given id and place types.',
    })
    .input(
      type({
        id: type('string'),
        placeTypes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getStopPointStopPointIdCarParks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/CarParks',
      tags: ['StopPoint'],
      summary: 'Get car parks corresponding to the given stop point id.',
    })
    .input(type({ stopPointId: type('string') }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getStopPointStopPointIdTaxiRanks: oc
    .route({
      method: 'GET',
      path: '/StopPoint/{stopPointId}/TaxiRanks',
      tags: ['StopPoint'],
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
    })
    .input(type({ stopPointId: type('string') }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array()),
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    oc
      .route({
        method: 'GET',
        path: '/TravelTimes/compareOverlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
      })
      .input(
        type({
          z: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          pinLat: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          pinLon: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          mapCenterLat: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          mapCenterLon: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          width: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          height: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          scenarioTitle: type('string'),
          timeOfDayId: type('string'),
          modeId: type('string'),
          direction: type("'Average' | 'From' | 'To'"),
          travelTimeInterval: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          compareType: type('string'),
          compareValue: type('string'),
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
        type({
          z: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          pinLat: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          pinLon: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          mapCenterLat: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          mapCenterLon: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          width: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          height: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          scenarioTitle: type('string'),
          timeOfDayId: type('string'),
          modeId: type('string'),
          direction: type("'Average' | 'From' | 'To'"),
          travelTimeInterval: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TflApiPresentationEntitiesPredictionSchema).array()),
}
