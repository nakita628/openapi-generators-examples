import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAreas: oc
    .route({
      method: 'GET',
      path: '/areas',
      tags: ['resources'],
      summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
      successDescription: 'List of packages',
    })
    .input(type({ 'format?': type("'json' | 'xml'") })),
  getEvents: oc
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
    ),
  getJurisdiction: oc
    .route({
      method: 'GET',
      path: '/jurisdiction',
      tags: ['resources'],
      summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
      successDescription: 'List of packages',
    })
    .input(type({ 'format?': type("'json' | 'xml'") })),
  getJurisdictiongeography: oc
    .route({
      method: 'GET',
      path: '/jurisdictiongeography',
      tags: ['resources'],
      summary: 'Provides the geographical boundaries for all the jurisdictions.',
      successDescription: 'List of packages',
    })
    .input(type({ 'format?': type("'json' | 'xml'") })),
}
