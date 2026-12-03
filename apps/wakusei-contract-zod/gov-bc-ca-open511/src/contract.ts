import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAreas: oc
    .route({
      method: 'GET',
      path: '/areas',
      tags: ['resources'],
      summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
      successDescription: 'List of packages',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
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
      z.object({
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
        status: z.enum(['ALL', 'ACTIVE', 'ARCHIVED']).default('ALL').exactOptional(),
        severity: z.string().default('MAJOR').exactOptional(),
        jurisdiction: z.string().default('drivebc.ca').exactOptional(),
        event_type: z
          .enum([
            'CONSTRUCTION',
            'SPECIAL_EVENT',
            'INCIDENT',
            'WEATHER_CONDITION',
            'ROAD_CONDITION',
          ])
          .default('INCIDENT')
          .exactOptional(),
        created: z.string().default('>2015-09-01T12:00:00Z').exactOptional(),
        updated: z.string().default('>2015-09-01T12:00:00Z').exactOptional(),
        road_name: z.string().default('Highway 99').exactOptional(),
        area_id: z.string().default('drivebc.ca/1').exactOptional(),
        bbox: z.string().default('-130,48,-116,60').exactOptional(),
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
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  getJurisdictiongeography: oc
    .route({
      method: 'GET',
      path: '/jurisdictiongeography',
      tags: ['resources'],
      summary: 'Provides the geographical boundaries for all the jurisdictions.',
      successDescription: 'List of packages',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
}
