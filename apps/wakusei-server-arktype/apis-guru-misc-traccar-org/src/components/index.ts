import { type } from 'arktype'

export const AttributeSchema = type({
  'attribute?': 'string',
  'description?': 'string',
  'expression?': 'string',
  'id?': 'number.integer',
  'type?': type('string').describe('String|Number|Boolean'),
})

export type AttributeSchema = typeof AttributeSchema.infer

export const CalendarSchema = type({
  'attributes?': type({}),
  'data?': type('string').describe('base64 encoded in iCalendar format'),
  'id?': 'number.integer',
  'name?': 'string',
})

export type CalendarSchema = typeof CalendarSchema.infer

export const CommandSchema = type({
  'attributes?': type({}),
  'description?': 'string',
  'deviceId?': 'number.integer',
  'id?': 'number.integer',
  'type?': 'string',
})

export type CommandSchema = typeof CommandSchema.infer

export const CommandTypeSchema = type({ 'type?': 'string' })

export type CommandTypeSchema = typeof CommandTypeSchema.infer

export const DeviceSchema = type({
  'attributes?': type({}),
  'category?': 'string',
  'contact?': 'string',
  'disabled?': 'boolean',
  'geofenceIds?': 'number.integer[]',
  'groupId?': 'number.integer',
  'id?': 'number.integer',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'model?': 'string',
  'name?': 'string',
  'phone?': 'string',
  'positionId?': 'number.integer',
  'status?': 'string',
  'uniqueId?': 'string',
})

export type DeviceSchema = typeof DeviceSchema.infer

export const DeviceAccumulatorsSchema = type({
  'deviceId?': 'number.integer',
  'hours?': 'number',
  'totalDistance?': type('number').describe('in meters'),
})

export type DeviceAccumulatorsSchema = typeof DeviceAccumulatorsSchema.infer

export const DriverSchema = type({
  'attributes?': type({}),
  'id?': 'number.integer',
  'name?': 'string',
  'uniqueId?': 'string',
})

export type DriverSchema = typeof DriverSchema.infer

export const EventSchema = type({
  'attributes?': type({}),
  'deviceId?': 'number.integer',
  'eventTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'geofenceId?': 'number.integer',
  'id?': 'number.integer',
  'maintenanceId?': 'number.integer',
  'positionId?': 'number.integer',
  'type?': 'string',
})

export type EventSchema = typeof EventSchema.infer

export const GeofenceSchema = type({
  'area?': 'string',
  'attributes?': type({}),
  'calendarId?': 'number.integer',
  'description?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
})

export type GeofenceSchema = typeof GeofenceSchema.infer

export const GroupSchema = type({
  'attributes?': type({}),
  'groupId?': 'number.integer',
  'id?': 'number.integer',
  'name?': 'string',
})

export type GroupSchema = typeof GroupSchema.infer

export const MaintenanceSchema = type({
  'attributes?': type({}),
  'id?': 'number.integer',
  'name?': 'string',
  'period?': 'number',
  'start?': 'number',
  'type?': 'string',
})

export type MaintenanceSchema = typeof MaintenanceSchema.infer

export const NotificationSchema = type({
  'always?': 'boolean',
  'attributes?': type({}),
  'calendarId?': 'number.integer',
  'id?': 'number.integer',
  'mail?': 'boolean',
  'sms?': 'boolean',
  'type?': 'string',
  'web?': 'boolean',
})

export type NotificationSchema = typeof NotificationSchema.infer

export const NotificationTypeSchema = type({ 'type?': 'string' })

export type NotificationTypeSchema = typeof NotificationTypeSchema.infer

export const PermissionSchema = type({
  'attributeId?': type('number.integer').describe(
    'Computed Attribute Id, can be second parameter only',
  ),
  'calendarId?': type('number.integer').describe(
    'Calendar Id, can be second parameter only and only in combination with userId',
  ),
  'deviceId?': type('number.integer').describe(
    'Device Id, can be first parameter or second only in combination with userId',
  ),
  'driverId?': type('number.integer').describe('Driver Id, can be second parameter only'),
  'geofenceId?': type('number.integer').describe('Geofence Id, can be second parameter only'),
  'groupId?': type('number.integer').describe(
    'Group Id, can be first parameter or second only in combination with userId',
  ),
  'managedUserId?': type('number.integer').describe(
    'User Id, can be second parameter only and only in combination with userId',
  ),
  'notificationId?': type('number.integer').describe(
    'Notification Id, can be second parameter only',
  ),
  'userId?': type('number.integer').describe('User Id, can be only first parameter'),
}).describe(
  'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
)

export type PermissionSchema = typeof PermissionSchema.infer

export const PositionSchema = type({
  'accuracy?': 'number',
  'address?': 'string',
  'altitude?': 'number',
  'attributes?': type({}),
  'course?': 'number',
  'deviceId?': 'number.integer',
  'deviceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'fixTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'id?': 'number.integer',
  'latitude?': 'number',
  'longitude?': 'number',
  'network?': type({}),
  'outdated?': 'boolean',
  'protocol?': 'string',
  'serverTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'speed?': type('number').describe('in knots'),
  'valid?': 'boolean',
})

export type PositionSchema = typeof PositionSchema.infer

export const ReportStopsSchema = type({
  'address?': 'string',
  'deviceId?': 'number.integer',
  'deviceName?': 'string',
  'duration?': 'number.integer',
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'engineHours?': 'number.integer',
  'lat?': 'number',
  'lon?': 'number',
  'spentFuel?': type('number').describe('in liters'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
})

export type ReportStopsSchema = typeof ReportStopsSchema.infer

export const ReportSummarySchema = type({
  'averageSpeed?': type('number').describe('in knots'),
  'deviceId?': 'number.integer',
  'deviceName?': 'string',
  'distance?': type('number').describe('in meters'),
  'engineHours?': 'number.integer',
  'maxSpeed?': type('number').describe('in knots'),
  'spentFuel?': type('number').describe('in liters'),
})

export type ReportSummarySchema = typeof ReportSummarySchema.infer

export const ReportTripsSchema = type({
  'averageSpeed?': type('number').describe('in knots'),
  'deviceId?': 'number.integer',
  'deviceName?': 'string',
  'distance?': type('number').describe('in meters'),
  'driverName?': 'string',
  'driverUniqueId?': 'number.integer',
  'duration?': 'number.integer',
  'endAddress?': 'string',
  'endLat?': 'number',
  'endLon?': 'number',
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'maxSpeed?': type('number').describe('in knots'),
  'spentFuel?': type('number').describe('in liters'),
  'startAddress?': 'string',
  'startLat?': 'number',
  'startLon?': 'number',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
})

export type ReportTripsSchema = typeof ReportTripsSchema.infer

export const ServerSchema = type({
  'attributes?': type({}),
  'bingKey?': 'string',
  'coordinateFormat?': 'string',
  'deviceReadonly?': 'boolean',
  'forceSettings?': 'boolean',
  'id?': 'number.integer',
  'latitude?': 'number',
  'limitCommands?': 'boolean',
  'longitude?': 'number',
  'map?': 'string',
  'mapUrl?': 'string',
  'poiLayer?': 'string',
  'readonly?': 'boolean',
  'registration?': 'boolean',
  'twelveHourFormat?': 'boolean',
  'version?': 'string',
  'zoom?': 'number.integer',
})

export type ServerSchema = typeof ServerSchema.infer

export const StatisticsSchema = type({
  'activeDevices?': 'number.integer',
  'activeUsers?': 'number.integer',
  'captureTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'messagesReceived?': 'number.integer',
  'messagesStored?': 'number.integer',
  'requests?': 'number.integer',
})

export type StatisticsSchema = typeof StatisticsSchema.infer

export const UserSchema = type({
  'administrator?': 'boolean',
  'attributes?': type({}),
  'coordinateFormat?': 'string',
  'deviceLimit?': 'number.integer',
  'deviceReadonly?': 'boolean',
  'disabled?': 'boolean',
  'email?': 'string',
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
  'id?': 'number.integer',
  'latitude?': 'number',
  'limitCommands?': 'boolean',
  'longitude?': 'number',
  'map?': 'string',
  'name?': 'string',
  'password?': 'string',
  'phone?': 'string',
  'poiLayer?': 'string',
  'readonly?': 'boolean',
  'twelveHourFormat?': 'boolean',
  'userLimit?': 'number.integer',
  'zoom?': 'number.integer',
})

export type UserSchema = typeof UserSchema.infer
