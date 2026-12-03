import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['resources'],
    summary: 'Lists road events',
    description:
      'The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided. ',
    successDescription: 'List of packages',
  })
  .input(
    type({
      'format?': type("'json' | 'xml'"),
      'status?': type("'ALL' | 'ACTIVE' | 'ARCHIVED'"),
      'severity?': type('string'),
      'jurisdiction?': type('string'),
      'event_type?': type(
        "'CONSTRUCTION' | 'SPECIAL_EVENT' | 'INCIDENT' | 'WEATHER_CONDITION' | 'ROAD_CONDITION'",
      ),
      'created?': type('string'),
      'updated?': type('string'),
      'road_name?': type('string'),
      'area_id?': type('string'),
      'bbox?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
