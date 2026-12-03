import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(TflApiPresentationEntitiesStopPointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaCategories = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Categories',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint additional information categories',
  })
  .output(v.array(TflApiPresentationEntitiesStopPointCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaModes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Modes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint modes',
  })
  .output(v.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaStopTypes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/StopTypes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint types',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointModeModes = os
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
  .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSearch = os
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
  .output(v.array(TflApiPresentationEntitiesLineServiceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSmsId = os
  .route({
    method: 'GET',
    path: '/StopPoint/Sms/{id}',
    tags: ['StopPoint'],
    summary: 'Gets a StopPoint for a given sms code.',
  })
  .input(v.object({ id: v.string(), output: v.optional(v.string()) }))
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
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointTypeTypesPagePage = os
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
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIds = os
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
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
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
  .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema))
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
    v.object({
      id: v.string(),
      lineIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesArrivalDepartureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdArrivals = os
  .route({
    method: 'GET',
    path: '/StopPoint/{id}/Arrivals',
    tags: ['StopPoint'],
    summary: 'Gets the list of arrival predictions for the given stop point id',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdCanReachOnLineLineId = os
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
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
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
    v.object({
      id: v.string(),
      line: v.string(),
      direction: v.picklist(['inbound', 'outbound', 'all']),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdDirectionToToStopPointId = os
  .route({
    method: 'GET',
    path: '/StopPoint/{id}/DirectionTo/{toStopPointId}',
    tags: ['StopPoint'],
    summary:
      'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
  })
  .input(v.object({ id: v.string(), toStopPointId: v.string(), lineId: v.optional(v.string()) }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdRoute = os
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
  .output(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdPlaceTypes = os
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
  .output(v.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdCarParks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/CarParks',
    tags: ['StopPoint'],
    summary: 'Get car parks corresponding to the given stop point id.',
  })
  .input(v.object({ stopPointId: v.string() }))
  .output(v.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdTaxiRanks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/TaxiRanks',
    tags: ['StopPoint'],
    summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
  })
  .input(v.object({ stopPointId: v.string() }))
  .output(v.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
