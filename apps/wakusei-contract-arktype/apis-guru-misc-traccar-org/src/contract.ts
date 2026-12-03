import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(AttributeSchema).array()),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attribute?': type('string'),
        'description?': type('string'),
        'expression?': type('string'),
        'type?': type('string').describe('String|Number|Boolean'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CalendarSchema).array()),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'data?': type('string').describe('base64 encoded in iCalendar format'),
        'name?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(CommandSchema).array()),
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
      type({
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CommandSchema).array()),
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
      type({
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'protocol?': type('string'),
        'textChannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(CommandTypeSchema).array()),
  putCommandsId: oc
    .route({
      method: 'PUT',
      path: '/commands/{id}',
      tags: ['Commands'],
      summary: 'Update a Saved Command',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'description?': type('string'),
        'deviceId?': type('number.integer'),
        'type?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'uniqueId?': type('string'),
      }),
    )
    .output(type(DeviceSchema).array()),
  postDevices: oc
    .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
    .input(DeviceSchema)
    .output(DeviceSchema),
  putDevicesId: oc
    .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'category?': type('string'),
        'contact?': type('string'),
        'disabled?': type('boolean'),
        'geofenceIds?': type('number.integer[]'),
        'groupId?': type('number.integer'),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
        'model?': type('string'),
        'name?': type('string'),
        'phone?': type('string'),
        'positionId?': type('number.integer'),
        'status?': type('string'),
        'uniqueId?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('number.integer'),
        'hours?': type('number'),
        'totalDistance?': type('number').describe('in meters'),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(DriverSchema).array()),
  postDrivers: oc
    .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
    .input(DriverSchema)
    .output(DriverSchema),
  putDriversId: oc
    .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'name?': type('string'),
        'uniqueId?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEventsId: oc
    .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GeofenceSchema).array()),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'area?': type('string'),
        'attributes?': type({}),
        'calendarId?': type('number.integer'),
        'description?': type('string'),
        'name?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(GroupSchema).array()),
  postGroups: oc
    .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create a Group' })
    .input(GroupSchema)
    .output(GroupSchema),
  putGroupsId: oc
    .route({ method: 'PUT', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a Group' })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'groupId?': type('number.integer'),
        'name?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(MaintenanceSchema).array()),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': type({}),
        'name?': type('string'),
        'period?': type('number'),
        'start?': type('number'),
        'type?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(NotificationSchema).array()),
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
    .output(type(NotificationTypeSchema).array()),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Update a Notification',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'always?': type('boolean'),
        'attributes?': type({}),
        'calendarId?': type('number.integer'),
        'mail?': type('boolean'),
        'sms?': type('boolean'),
        'type?': type('string'),
        'web?': type('boolean'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PositionSchema).array()),
  getReportsEvents: oc
    .route({
      method: 'GET',
      path: '/reports/events',
      tags: ['Reports'],
      summary: 'Fetch a list of Events within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      type({
        'deviceId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'groupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(EventSchema).array()),
  getReportsRoute: oc
    .route({
      method: 'GET',
      path: '/reports/route',
      tags: ['Reports'],
      summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      type({
        'deviceId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'groupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(PositionSchema).array()),
  getReportsStops: oc
    .route({
      method: 'GET',
      path: '/reports/stops',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      type({
        'deviceId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'groupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ReportStopsSchema).array()),
  getReportsSummary: oc
    .route({
      method: 'GET',
      path: '/reports/summary',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      type({
        'deviceId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'groupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ReportSummarySchema).array()),
  getReportsTrips: oc
    .route({
      method: 'GET',
      path: '/reports/trips',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      type({
        'deviceId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'groupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ReportTripsSchema).array()),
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
    .input(type({ 'token?': type('string') }))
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
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(StatisticsSchema).array()),
  getUsers: oc
    .route({ method: 'GET', path: '/users', tags: ['Users'], summary: 'Fetch a list of Users' })
    .input(type({ 'userId?': type('string') }))
    .output(type(UserSchema).array()),
  postUsers: oc
    .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create a User' })
    .input(UserSchema)
    .output(UserSchema),
  putUsersId: oc
    .route({ method: 'PUT', path: '/users/{id}', tags: ['Users'], summary: 'Update a User' })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'administrator?': type('boolean'),
        'attributes?': type({}),
        'coordinateFormat?': type('string'),
        'deviceLimit?': type('number.integer'),
        'deviceReadonly?': type('boolean'),
        'disabled?': type('boolean'),
        'email?': type('string'),
        'expirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
        'latitude?': type('number'),
        'limitCommands?': type('boolean'),
        'longitude?': type('number'),
        'map?': type('string'),
        'name?': type('string'),
        'password?': type('string'),
        'phone?': type('string'),
        'poiLayer?': type('string'),
        'readonly?': type('boolean'),
        'twelveHourFormat?': type('boolean'),
        'userLimit?': type('number.integer'),
        'zoom?': type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
}
