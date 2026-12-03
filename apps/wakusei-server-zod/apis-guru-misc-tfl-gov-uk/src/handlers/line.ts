import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
} from '../components'

export const getLineMetaDisruptionCategories = os
  .route({
    method: 'GET',
    path: '/Line/Meta/DisruptionCategories',
    tags: ['Line'],
    summary: 'Gets a list of valid disruption categories',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaModes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Modes',
    tags: ['Line'],
    summary: 'Gets a list of valid modes',
  })
  .output(z.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaServiceTypes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/ServiceTypes',
    tags: ['Line'],
    summary: 'Gets a list of valid ServiceTypes to filter on',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaSeverity = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Severity',
    tags: ['Line'],
    summary: 'Gets a list of valid severity codes',
  })
  .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModes = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesDisruption = os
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
  .output(z.array(TflApiPresentationEntitiesDisruptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesRoute = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesStatus = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineRoute = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineSearchQuery = os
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
  .output(TflApiPresentationEntitiesRouteSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineStatusSeverity = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIds = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsArrivalsStopPointId = os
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
  .output(z.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsDisruption = os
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
  .output(z.array(TflApiPresentationEntitiesDisruptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsRoute = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatus = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatusStartDateToEndDate = os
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
  .output(z.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdRouteSequenceDirection = os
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
  .output(TflApiPresentationEntitiesRouteSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdStopPoints = os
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
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdTimetableFromStopPointId = os
  .route({
    method: 'GET',
    path: '/Line/{id}/Timetable/{fromStopPointId}',
    tags: ['Line'],
    summary: 'Gets the timetable for a specified station on the give line',
  })
  .input(z.object({ fromStopPointId: z.string(), id: z.string() }))
  .output(TflApiPresentationEntitiesTimetableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdTimetableFromStopPointIdToToStopPointId = os
  .route({
    method: 'GET',
    path: '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
    tags: ['Line'],
    summary:
      'Gets the timetable for a specified station on the give line with specified destination',
  })
  .input(z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }))
  .output(TflApiPresentationEntitiesTimetableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
