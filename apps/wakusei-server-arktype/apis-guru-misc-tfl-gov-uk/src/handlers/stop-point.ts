import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(TflApiPresentationEntitiesStopPointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaCategories = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Categories',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint additional information categories',
  })
  .output(type(TflApiPresentationEntitiesStopPointCategorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaModes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/Modes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint modes',
  })
  .output(type(TflApiPresentationEntitiesModeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointMetaStopTypes = os
  .route({
    method: 'GET',
    path: '/StopPoint/Meta/StopTypes',
    tags: ['StopPoint'],
    summary: 'Gets the list of available StopPoint types',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointModeModes = os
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
  .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSearch = os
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
      'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      query: type('string'),
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type(TflApiPresentationEntitiesLineServiceTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointSmsId = os
  .route({
    method: 'GET',
    path: '/StopPoint/Sms/{id}',
    tags: ['StopPoint'],
    summary: 'Gets a StopPoint for a given sms code.',
  })
  .input(type({ id: type('string'), 'output?': type('string') }))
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
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointTypeTypesPagePage = os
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
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIds = os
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
      'includeCrowdingData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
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
      'getFamily?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRouteBlockedStops?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'flattenResponse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array())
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
    type({
      id: type('string'),
      lineIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(TflApiPresentationEntitiesArrivalDepartureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdArrivals = os
  .route({
    method: 'GET',
    path: '/StopPoint/{id}/Arrivals',
    tags: ['StopPoint'],
    summary: 'Gets the list of arrival predictions for the given stop point id',
  })
  .input(type({ id: type('string') }))
  .output(type(TflApiPresentationEntitiesPredictionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdCanReachOnLineLineId = os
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
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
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
    type({
      id: type('string'),
      line: type('string'),
      direction: type("'inbound' | 'outbound' | 'all'"),
    }),
  )
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdDirectionToToStopPointId = os
  .route({
    method: 'GET',
    path: '/StopPoint/{id}/DirectionTo/{toStopPointId}',
    tags: ['StopPoint'],
    summary:
      'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
  })
  .input(type({ id: type('string'), toStopPointId: type('string'), 'lineId?': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdRoute = os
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
  .output(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointIdPlaceTypes = os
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
  .output(type(TflApiPresentationEntitiesPlaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdCarParks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/CarParks',
    tags: ['StopPoint'],
    summary: 'Get car parks corresponding to the given stop point id.',
  })
  .input(type({ stopPointId: type('string') }))
  .output(type(TflApiPresentationEntitiesPlaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopPointStopPointIdTaxiRanks = os
  .route({
    method: 'GET',
    path: '/StopPoint/{stopPointId}/TaxiRanks',
    tags: ['StopPoint'],
    summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
  })
  .input(type({ stopPointId: type('string') }))
  .output(type(TflApiPresentationEntitiesPlaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
