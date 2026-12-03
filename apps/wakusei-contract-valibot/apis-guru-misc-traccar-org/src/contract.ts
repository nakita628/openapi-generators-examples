import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AttributeSchema,
  CalendarSchema,
  CommandSchema,
  CommandTypeSchema,
  DeviceSchema,
  DriverSchema,
  EventSchema,
  GeofenceSchema,
  GroupSchema,
  MaintenanceSchema,
  NotificationSchema,
  NotificationTypeSchema,
  PermissionSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
  ServerSchema,
  StatisticsSchema,
  UserSchema,
} from './components'

export const contract = {
  getAttributesComputed: oc
    .route({
      method: 'GET',
      path: '/attributes/computed',
      tags: ['Attributes'],
      summary: 'Fetch a list of Attributes',
      description: 'Without params, it returns a list of Attributes the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AttributeSchema)),
  postAttributesComputed: oc
    .route({
      method: 'POST',
      path: '/attributes/computed',
      tags: ['Attributes'],
      summary: 'Create an Attribute',
    })
    .input(AttributeSchema)
    .output(AttributeSchema),
  putAttributesComputedId: oc
    .route({
      method: 'PUT',
      path: '/attributes/computed/{id}',
      tags: ['Attributes'],
      summary: 'Update an Attribute',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attribute: v.optional(v.string()),
        description: v.optional(v.string()),
        expression: v.optional(v.string()),
        type: v.optional(v.pipe(v.string(), v.description('String|Number|Boolean'))),
      }),
    )
    .output(AttributeSchema),
  deleteAttributesComputedId: oc
    .route({
      method: 'DELETE',
      path: '/attributes/computed/{id}',
      tags: ['Attributes'],
      summary: 'Delete an Attribute',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getCalendars: oc
    .route({
      method: 'GET',
      path: '/calendars',
      tags: ['Calendars'],
      summary: 'Fetch a list of Calendars',
      description: 'Without params, it returns a list of Calendars the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(CalendarSchema)),
  postCalendars: oc
    .route({
      method: 'POST',
      path: '/calendars',
      tags: ['Calendars'],
      summary: 'Create a Calendar',
    })
    .input(CalendarSchema)
    .output(CalendarSchema),
  putCalendarsId: oc
    .route({
      method: 'PUT',
      path: '/calendars/{id}',
      tags: ['Calendars'],
      summary: 'Update a Calendar',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        data: v.optional(v.pipe(v.string(), v.description('base64 encoded in iCalendar format'))),
        name: v.optional(v.string()),
      }),
    )
    .output(CalendarSchema),
  deleteCalendarsId: oc
    .route({
      method: 'DELETE',
      path: '/calendars/{id}',
      tags: ['Calendars'],
      summary: 'Delete a Calendar',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getCommands: oc
    .route({
      method: 'GET',
      path: '/commands',
      tags: ['Commands'],
      summary: 'Fetch a list of Saved Commands',
      description: 'Without params, it returns a list of Saved Commands the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(CommandSchema)),
  postCommands: oc
    .route({
      method: 'POST',
      path: '/commands',
      tags: ['Commands'],
      summary: 'Create a Saved Command',
    })
    .input(CommandSchema)
    .output(CommandSchema),
  getCommandsSend: oc
    .route({
      method: 'GET',
      path: '/commands/send',
      tags: ['Commands'],
      summary: 'Fetch a list of Saved Commands supported by Device at the moment',
      description:
        'Return a list of saved commands linked to Device and its groups, filtered by current Device protocol support',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(CommandSchema)),
  postCommandsSend: oc
    .route({
      method: 'POST',
      path: '/commands/send',
      tags: ['Commands'],
      summary: 'Dispatch commands to device',
      description: 'Dispatch a new command or Saved Command if _body.id_ set',
      successDescription: 'Command sent',
    })
    .input(CommandSchema)
    .output(CommandSchema),
  getCommandsTypes: oc
    .route({
      method: 'GET',
      path: '/commands/types',
      tags: ['Commands'],
      summary:
        'Fetch a list of available Commands for the Device or all possible Commands if Device ommited',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        protocol: v.optional(v.string()),
        textChannel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(CommandTypeSchema)),
  putCommandsId: oc
    .route({
      method: 'PUT',
      path: '/commands/{id}',
      tags: ['Commands'],
      summary: 'Update a Saved Command',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        description: v.optional(v.string()),
        deviceId: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.string()),
      }),
    )
    .output(CommandSchema),
  deleteCommandsId: oc
    .route({
      method: 'DELETE',
      path: '/commands/{id}',
      tags: ['Commands'],
      summary: 'Delete a Saved Command',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/devices',
      tags: ['Devices'],
      summary: 'Fetch a list of Devices',
      description: "Without any params, returns a list of the user's devices",
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        uniqueId: v.optional(v.string()),
      }),
    )
    .output(v.array(DeviceSchema)),
  postDevices: oc
    .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
    .input(DeviceSchema)
    .output(DeviceSchema),
  putDevicesId: oc
    .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        category: v.optional(v.string()),
        contact: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
        geofenceIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        groupId: v.optional(v.pipe(v.number(), v.integer())),
        lastUpdate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
          ),
        ),
        model: v.optional(v.string()),
        name: v.optional(v.string()),
        phone: v.optional(v.string()),
        positionId: v.optional(v.pipe(v.number(), v.integer())),
        status: v.optional(v.string()),
        uniqueId: v.optional(v.string()),
      }),
    )
    .output(DeviceSchema),
  deleteDevicesId: oc
    .route({
      method: 'DELETE',
      path: '/devices/{id}',
      tags: ['Devices'],
      summary: 'Delete a Device',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  putDevicesIdAccumulators: oc
    .route({
      method: 'PUT',
      path: '/devices/{id}/accumulators',
      tags: ['Devices'],
      summary: 'Update total distance and hours of the Device',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        deviceId: v.optional(v.pipe(v.number(), v.integer())),
        hours: v.optional(v.number()),
        totalDistance: v.optional(v.pipe(v.number(), v.description('in meters'))),
      }),
    ),
  getDrivers: oc
    .route({
      method: 'GET',
      path: '/drivers',
      tags: ['Drivers'],
      summary: 'Fetch a list of Drivers',
      description: 'Without params, it returns a list of Drivers the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(DriverSchema)),
  postDrivers: oc
    .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
    .input(DriverSchema)
    .output(DriverSchema),
  putDriversId: oc
    .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        name: v.optional(v.string()),
        uniqueId: v.optional(v.string()),
      }),
    )
    .output(DriverSchema),
  deleteDriversId: oc
    .route({
      method: 'DELETE',
      path: '/drivers/{id}',
      tags: ['Drivers'],
      summary: 'Delete a Driver',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getEventsId: oc
    .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(EventSchema),
  getGeofences: oc
    .route({
      method: 'GET',
      path: '/geofences',
      tags: ['Geofences'],
      summary: 'Fetch a list of Geofences',
      description: 'Without params, it returns a list of Geofences the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(GeofenceSchema)),
  postGeofences: oc
    .route({
      method: 'POST',
      path: '/geofences',
      tags: ['Geofences'],
      summary: 'Create a Geofence',
    })
    .input(GeofenceSchema)
    .output(GeofenceSchema),
  putGeofencesId: oc
    .route({
      method: 'PUT',
      path: '/geofences/{id}',
      tags: ['Geofences'],
      summary: 'Update a Geofence',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        area: v.optional(v.string()),
        attributes: v.optional(v.partial(v.object({}))),
        calendarId: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GeofenceSchema),
  deleteGeofencesId: oc
    .route({
      method: 'DELETE',
      path: '/geofences/{id}',
      tags: ['Geofences'],
      summary: 'Delete a Geofence',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'Fetch a list of Groups',
      description: 'Without any params, returns a list of the Groups the user belongs to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(GroupSchema)),
  postGroups: oc
    .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create a Group' })
    .input(GroupSchema)
    .output(GroupSchema),
  putGroupsId: oc
    .route({ method: 'PUT', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a Group' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        groupId: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
      }),
    )
    .output(GroupSchema),
  deleteGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Delete a Group',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getMaintenance: oc
    .route({
      method: 'GET',
      path: '/maintenance',
      tags: ['Maintenance'],
      summary: 'Fetch a list of Maintenance',
      description: 'Without params, it returns a list of Maintenance the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(MaintenanceSchema)),
  postMaintenance: oc
    .route({
      method: 'POST',
      path: '/maintenance',
      tags: ['Maintenance'],
      summary: 'Create a Maintenance',
    })
    .input(MaintenanceSchema)
    .output(MaintenanceSchema),
  putMaintenanceId: oc
    .route({
      method: 'PUT',
      path: '/maintenance/{id}',
      tags: ['Maintenance'],
      summary: 'Update a Maintenance',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attributes: v.optional(v.partial(v.object({}))),
        name: v.optional(v.string()),
        period: v.optional(v.number()),
        start: v.optional(v.number()),
        type: v.optional(v.string()),
      }),
    )
    .output(MaintenanceSchema),
  deleteMaintenanceId: oc
    .route({
      method: 'DELETE',
      path: '/maintenance/{id}',
      tags: ['Maintenance'],
      summary: 'Delete a Maintenance',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Fetch a list of Notifications',
      description: 'Without params, it returns a list of Notifications the user has access to',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NotificationSchema)),
  postNotifications: oc
    .route({
      method: 'POST',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Create a Notification',
    })
    .input(NotificationSchema)
    .output(NotificationSchema),
  postNotificationsTest: oc.route({
    method: 'POST',
    path: '/notifications/test',
    tags: ['Notifications'],
    summary: 'Send test notification to current user via Email and SMS',
    successStatus: 204,
    successDescription: 'Successful sending',
  }),
  getNotificationsTypes: oc
    .route({
      method: 'GET',
      path: '/notifications/types',
      tags: ['Notifications'],
      summary: 'Fetch a list of available Notification types',
    })
    .output(v.array(NotificationTypeSchema)),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Update a Notification',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        always: v.optional(v.boolean()),
        attributes: v.optional(v.partial(v.object({}))),
        calendarId: v.optional(v.pipe(v.number(), v.integer())),
        mail: v.optional(v.boolean()),
        sms: v.optional(v.boolean()),
        type: v.optional(v.string()),
        web: v.optional(v.boolean()),
      }),
    )
    .output(NotificationSchema),
  deleteNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Delete a Notification',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postPermissions: oc
    .route({
      method: 'POST',
      path: '/permissions',
      tags: ['Permissions'],
      summary: 'Link an Object to another Object',
    })
    .input(PermissionSchema)
    .output(PermissionSchema),
  deletePermissions: oc
    .route({
      method: 'DELETE',
      path: '/permissions',
      tags: ['Permissions'],
      summary: 'Unlink an Object from another Object',
      successStatus: 204,
    })
    .input(PermissionSchema),
  getPositions: oc
    .route({
      method: 'GET',
      path: '/positions',
      tags: ['Positions'],
      summary: 'Fetches a list of Positions',
      description:
        "We strongly recommend using [Traccar WebSocket API](https://www.traccar.org/traccar-api/) instead of periodically polling positions endpoint. Without any params, it returns a list of last known positions for all the user's Devices. _from_ and _to_ fields are not required with _id_.",
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(PositionSchema)),
  getReportsEvents: oc
    .route({
      method: 'GET',
      path: '/reports/events',
      tags: ['Reports'],
      summary: 'Fetch a list of Events within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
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
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(EventSchema)),
  getReportsRoute: oc
    .route({
      method: 'GET',
      path: '/reports/route',
      tags: ['Reports'],
      summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(PositionSchema)),
  getReportsStops: oc
    .route({
      method: 'GET',
      path: '/reports/stops',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(ReportStopsSchema)),
  getReportsSummary: oc
    .route({
      method: 'GET',
      path: '/reports/summary',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(ReportSummarySchema)),
  getReportsTrips: oc
    .route({
      method: 'GET',
      path: '/reports/trips',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      v.object({
        deviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(ReportTripsSchema)),
  getServer: oc
    .route({
      method: 'GET',
      path: '/server',
      tags: ['Server'],
      summary: 'Fetch Server information',
    })
    .output(ServerSchema),
  putServer: oc
    .route({
      method: 'PUT',
      path: '/server',
      tags: ['Server'],
      summary: 'Update Server information',
    })
    .input(ServerSchema)
    .output(ServerSchema),
  getSession: oc
    .route({
      method: 'GET',
      path: '/session',
      tags: ['Session'],
      summary: 'Fetch Session information',
    })
    .input(v.object({ token: v.optional(v.string()) }))
    .output(UserSchema),
  postSession: oc
    .route({ method: 'POST', path: '/session', tags: ['Session'], summary: 'Create a new Session' })
    .output(UserSchema),
  deleteSession: oc.route({
    method: 'DELETE',
    path: '/session',
    tags: ['Session'],
    summary: 'Close the Session',
    successStatus: 204,
  }),
  getStatistics: oc
    .route({
      method: 'GET',
      path: '/statistics',
      tags: ['Statistics'],
      summary: 'Fetch server Statistics',
    })
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(StatisticsSchema)),
  getUsers: oc
    .route({ method: 'GET', path: '/users', tags: ['Users'], summary: 'Fetch a list of Users' })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(v.array(UserSchema)),
  postUsers: oc
    .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create a User' })
    .input(UserSchema)
    .output(UserSchema),
  putUsersId: oc
    .route({ method: 'PUT', path: '/users/{id}', tags: ['Users'], summary: 'Update a User' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        administrator: v.optional(v.boolean()),
        attributes: v.optional(v.partial(v.object({}))),
        coordinateFormat: v.optional(v.string()),
        deviceLimit: v.optional(v.pipe(v.number(), v.integer())),
        deviceReadonly: v.optional(v.boolean()),
        disabled: v.optional(v.boolean()),
        email: v.optional(v.string()),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
          ),
        ),
        latitude: v.optional(v.number()),
        limitCommands: v.optional(v.boolean()),
        longitude: v.optional(v.number()),
        map: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
        phone: v.optional(v.string()),
        poiLayer: v.optional(v.string()),
        readonly: v.optional(v.boolean()),
        twelveHourFormat: v.optional(v.boolean()),
        userLimit: v.optional(v.pipe(v.number(), v.integer())),
        zoom: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(UserSchema),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Delete a User',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
}
