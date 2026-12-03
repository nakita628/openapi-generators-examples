import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaModes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Modes',
    tags: ['Line'],
    summary: 'Gets a list of valid modes',
  })
  .output(v.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaServiceTypes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/ServiceTypes',
    tags: ['Line'],
    summary: 'Gets a list of valid ServiceTypes to filter on',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaSeverity = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Severity',
    tags: ['Line'],
    summary: 'Gets a list of valid severity codes',
  })
  .output(v.array(TflApiPresentationEntitiesStatusSeveritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModes = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesDisruption = os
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
  .output(v.array(TflApiPresentationEntitiesDisruptionSchema))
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesStatus = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineSearchQuery = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIds = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsArrivalsStopPointId = os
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
  .output(v.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsDisruption = os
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
  .output(v.array(TflApiPresentationEntitiesDisruptionSchema))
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatus = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatusStartDateToEndDate = os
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
  .output(v.array(TflApiPresentationEntitiesLineSchema))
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
  .output(v.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdTimetableFromStopPointId = os
  .route({
    method: 'GET',
    path: '/Line/{id}/Timetable/{fromStopPointId}',
    tags: ['Line'],
    summary: 'Gets the timetable for a specified station on the give line',
  })
  .input(v.object({ fromStopPointId: v.string(), id: v.string() }))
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
  .input(v.object({ fromStopPointId: v.string(), id: v.string(), toStopPointId: v.string() }))
  .output(TflApiPresentationEntitiesTimetableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
