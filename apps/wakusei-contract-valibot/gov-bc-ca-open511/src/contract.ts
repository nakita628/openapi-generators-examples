import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAreas: oc
    .route({
      method: 'GET',
      path: '/areas',
      tags: ['resources'],
      summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
      successDescription: 'List of packages',
    })
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) })),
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
      v.object({
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
        status: v.optional(v.optional(v.picklist(['ALL', 'ACTIVE', 'ARCHIVED']), 'ALL')),
        severity: v.optional(v.optional(v.string(), 'MAJOR')),
        jurisdiction: v.optional(v.optional(v.string(), 'drivebc.ca')),
        event_type: v.optional(
          v.optional(
            v.picklist([
              'CONSTRUCTION',
              'SPECIAL_EVENT',
              'INCIDENT',
              'WEATHER_CONDITION',
              'ROAD_CONDITION',
            ]),
            'INCIDENT',
          ),
        ),
        created: v.optional(v.optional(v.string(), '>2015-09-01T12:00:00Z')),
        updated: v.optional(v.optional(v.string(), '>2015-09-01T12:00:00Z')),
        road_name: v.optional(v.optional(v.string(), 'Highway 99')),
        area_id: v.optional(v.optional(v.string(), 'drivebc.ca/1')),
        bbox: v.optional(v.optional(v.string(), '-130,48,-116,60')),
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
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) })),
  getJurisdictiongeography: oc
    .route({
      method: 'GET',
      path: '/jurisdictiongeography',
      tags: ['resources'],
      summary: 'Provides the geographical boundaries for all the jurisdictions.',
      successDescription: 'List of packages',
    })
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) })),
}
