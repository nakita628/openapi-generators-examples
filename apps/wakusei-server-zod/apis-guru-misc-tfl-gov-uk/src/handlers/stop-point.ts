import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
} from '../components'

export const getStopPoint = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(TflApiPresentationEntitiesStopPointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaCategories = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Categories',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint additional information categories',
  })
  .output(z.array(TflApiPresentationEntitiesStopPointCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaModes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Modes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint modes',
  })
  .output(z.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaStopTypes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/StopTypes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint types',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointModeModes = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(TflApiPresentationEntitiesStopPointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointModeModesDisruption = os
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
  .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSearch = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(TflApiPresentationEntitiesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSearchQuery = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(TflApiPresentationEntitiesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointServiceTypes = os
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
  .output(z.array(TflApiPresentationEntitiesLineServiceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSmsId = os
  .route({
    method: 'GET',
    path: '/StopPoint/Sms/{id}',
    tags: ['StopPoint'],
    summary: 'Gets a StopPoint for a given sms code.',
  })
  .input(z.object({ id: z.string(), output: z.string().exactOptional() }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointTypeTypes = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointTypeTypesPagePage = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIds = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdsDisruption = os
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
  .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdArrivalDepartures = os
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
  .output(z.array(TflApiPresentationEntitiesArrivalDepartureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdArrivals = os
  .route({
    method: 'GET',
    path: '/StopPoint/{id}/Arrivals',
    tags: ['StopPoint'],
    summary: 'Gets the list of arrival predictions for the given stop point id',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdCanReachOnLineLineId = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdCrowdingLine = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdDirectionToToStopPointId = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdRoute = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdPlaceTypes = os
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
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdCarParks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/CarParks',
    tags: ['StopPoint'],
    summary: 'Get car parks corresponding to the given stop point id.',
  })
  .input(z.object({ stopPointId: z.string() }))
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdTaxiRanks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/TaxiRanks',
    tags: ['StopPoint'],
    summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
  })
  .input(z.object({ stopPointId: z.string() }))
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
