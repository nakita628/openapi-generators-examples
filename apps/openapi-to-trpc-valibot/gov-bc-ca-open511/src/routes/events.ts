import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
        status: v.optional(v.picklist(['ALL', 'ACTIVE', 'ARCHIVED']), 'ALL'),
        severity: v.optional(v.string(), 'MAJOR'),
        jurisdiction: v.optional(v.string(), 'drivebc.ca'),
        event_type: v.optional(
          v.picklist([
            'CONSTRUCTION',
            'SPECIAL_EVENT',
            'INCIDENT',
            'WEATHER_CONDITION',
            'ROAD_CONDITION',
          ]),
          'INCIDENT',
        ),
        created: v.optional(v.string(), '>2015-09-01T12:00:00Z'),
        updated: v.optional(v.string(), '>2015-09-01T12:00:00Z'),
        road_name: v.optional(v.string(), 'Highway 99'),
        area_id: v.optional(v.string(), 'drivebc.ca/1'),
        bbox: v.optional(v.string(), '-130,48,-116,60'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
