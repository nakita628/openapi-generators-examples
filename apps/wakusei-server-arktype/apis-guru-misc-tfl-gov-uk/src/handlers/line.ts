import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaModes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Modes',
    tags: ['Line'],
    summary: 'Gets a list of valid modes',
  })
  .output(type(TflApiPresentationEntitiesModeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaServiceTypes = os
  .route({
    method: 'GET',
    path: '/Line/Meta/ServiceTypes',
    tags: ['Line'],
    summary: 'Gets a list of valid ServiceTypes to filter on',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineMetaSeverity = os
  .route({
    method: 'GET',
    path: '/Line/Meta/Severity',
    tags: ['Line'],
    summary: 'Gets a list of valid severity codes',
  })
  .output(type(TflApiPresentationEntitiesStatusSeveritySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModes = os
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesDisruption = os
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
  .output(type(TflApiPresentationEntitiesDisruptionSchema).array())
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineModeModesStatus = os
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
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
    type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineSearchQuery = os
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
    type({
      severity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIds = os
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsArrivalsStopPointId = os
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
  .output(type(TflApiPresentationEntitiesPredictionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsDisruption = os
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
  .output(type(TflApiPresentationEntitiesDisruptionSchema).array())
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatus = os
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdsStatusStartDateToEndDate = os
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
  .output(type(TflApiPresentationEntitiesLineSchema).array())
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
    type({
      id: type('string'),
      'tflOperatedNationalRailStationsOnly?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(TflApiPresentationEntitiesStopPointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLineIdTimetableFromStopPointId = os
  .route({
    method: 'GET',
    path: '/Line/{id}/Timetable/{fromStopPointId}',
    tags: ['Line'],
    summary: 'Gets the timetable for a specified station on the give line',
  })
  .input(type({ fromStopPointId: type('string'), id: type('string') }))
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
  .input(
    type({ fromStopPointId: type('string'), id: type('string'), toStopPointId: type('string') }),
  )
  .output(TflApiPresentationEntitiesTimetableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
