import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AttributeSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attribute: z.string().exactOptional(),
        description: z.string().exactOptional(),
        expression: z.string().exactOptional(),
        type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CalendarSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        data: z
          .string()
          .meta({ description: 'base64 encoded in iCalendar format' })
          .exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(CommandSchema)),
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
      z.object({
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CommandSchema)),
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
      z.object({
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        protocol: z.string().exactOptional(),
        textChannel: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(CommandTypeSchema)),
  putCommandsId: oc
    .route({
      method: 'PUT',
      path: '/commands/{id}',
      tags: ['Commands'],
      summary: 'Update a Saved Command',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        deviceId: z.int().exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uniqueId: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeviceSchema)),
  postDevices: oc
    .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
    .input(DeviceSchema)
    .output(DeviceSchema),
  putDevicesId: oc
    .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        category: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
        geofenceIds: z.array(z.int()).exactOptional(),
        groupId: z.int().exactOptional(),
        lastUpdate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
          .exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        positionId: z.int().exactOptional(),
        status: z.string().exactOptional(),
        uniqueId: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        deviceId: z.int().exactOptional(),
        hours: z.number().exactOptional(),
        totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(DriverSchema)),
  postDrivers: oc
    .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
    .input(DriverSchema)
    .output(DriverSchema),
  putDriversId: oc
    .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        name: z.string().exactOptional(),
        uniqueId: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getEventsId: oc
    .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(GeofenceSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        area: z.string().exactOptional(),
        attributes: z.object({}).exactOptional(),
        calendarId: z.int().exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GroupSchema)),
  postGroups: oc
    .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create a Group' })
    .input(GroupSchema)
    .output(GroupSchema),
  putGroupsId: oc
    .route({ method: 'PUT', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a Group' })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        groupId: z.int().exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(MaintenanceSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attributes: z.object({}).exactOptional(),
        name: z.string().exactOptional(),
        period: z.number().exactOptional(),
        start: z.number().exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(NotificationSchema)),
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
    .output(z.array(NotificationTypeSchema)),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Update a Notification',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        always: z.boolean().exactOptional(),
        attributes: z.object({}).exactOptional(),
        calendarId: z.int().exactOptional(),
        mail: z.boolean().exactOptional(),
        sms: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        web: z.boolean().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PositionSchema)),
  getReportsEvents: oc
    .route({
      method: 'GET',
      path: '/reports/events',
      tags: ['Reports'],
      summary: 'Fetch a list of Events within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(EventSchema)),
  getReportsRoute: oc
    .route({
      method: 'GET',
      path: '/reports/route',
      tags: ['Reports'],
      summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(PositionSchema)),
  getReportsStops: oc
    .route({
      method: 'GET',
      path: '/reports/stops',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportStopsSchema)),
  getReportsSummary: oc
    .route({
      method: 'GET',
      path: '/reports/summary',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportSummarySchema)),
  getReportsTrips: oc
    .route({
      method: 'GET',
      path: '/reports/trips',
      tags: ['Reports'],
      summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
    })
    .input(
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportTripsSchema)),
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
    .input(z.object({ token: z.string().exactOptional() }))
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
      z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }),
    )
    .output(z.array(StatisticsSchema)),
  getUsers: oc
    .route({ method: 'GET', path: '/users', tags: ['Users'], summary: 'Fetch a list of Users' })
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(z.array(UserSchema)),
  postUsers: oc
    .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create a User' })
    .input(UserSchema)
    .output(UserSchema),
  putUsersId: oc
    .route({ method: 'PUT', path: '/users/{id}', tags: ['Users'], summary: 'Update a User' })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        administrator: z.boolean().exactOptional(),
        attributes: z.object({}).exactOptional(),
        coordinateFormat: z.string().exactOptional(),
        deviceLimit: z.int().exactOptional(),
        deviceReadonly: z.boolean().exactOptional(),
        disabled: z.boolean().exactOptional(),
        email: z.string().exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
          .exactOptional(),
        latitude: z.number().exactOptional(),
        limitCommands: z.boolean().exactOptional(),
        longitude: z.number().exactOptional(),
        map: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        poiLayer: z.string().exactOptional(),
        readonly: z.boolean().exactOptional(),
        twelveHourFormat: z.boolean().exactOptional(),
        userLimit: z.int().exactOptional(),
        zoom: z.int().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
}
