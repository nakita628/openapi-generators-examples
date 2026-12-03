import * as z from 'zod'

export const AttributeSchema = z.object({
  attribute: z.string().exactOptional(),
  description: z.string().exactOptional(),
  expression: z.string().exactOptional(),
  id: z.int().exactOptional(),
  type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
})

export type AttributeSchema = z.infer<typeof AttributeSchema>

export const CalendarSchema = z.object({
  attributes: z.object({}).exactOptional(),
  data: z.string().meta({ description: 'base64 encoded in iCalendar format' }).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type CalendarSchema = z.infer<typeof CalendarSchema>

export const CommandSchema = z.object({
  attributes: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  deviceId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type CommandSchema = z.infer<typeof CommandSchema>

export const CommandTypeSchema = z.object({ type: z.string().exactOptional() })

export type CommandTypeSchema = z.infer<typeof CommandTypeSchema>

export const DeviceSchema = z.object({
  attributes: z.object({}).exactOptional(),
  category: z.string().exactOptional(),
  contact: z.string().exactOptional(),
  disabled: z.boolean().exactOptional(),
  geofenceIds: z.array(z.int()).exactOptional(),
  groupId: z.int().exactOptional(),
  id: z.int().exactOptional(),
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
})

export type DeviceSchema = z.infer<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = z.object({
  deviceId: z.int().exactOptional(),
  hours: z.number().exactOptional(),
  totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
})

export type DeviceAccumulatorsSchema = z.infer<typeof DeviceAccumulatorsSchema>

export const DriverSchema = z.object({
  attributes: z.object({}).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  uniqueId: z.string().exactOptional(),
})

export type DriverSchema = z.infer<typeof DriverSchema>

export const EventSchema = z.object({
  attributes: z.object({}).exactOptional(),
  deviceId: z.int().exactOptional(),
  eventTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  geofenceId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  maintenanceId: z.int().exactOptional(),
  positionId: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type EventSchema = z.infer<typeof EventSchema>

export const GeofenceSchema = z.object({
  area: z.string().exactOptional(),
  attributes: z.object({}).exactOptional(),
  calendarId: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type GeofenceSchema = z.infer<typeof GeofenceSchema>

export const GroupSchema = z.object({
  attributes: z.object({}).exactOptional(),
  groupId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type GroupSchema = z.infer<typeof GroupSchema>

export const MaintenanceSchema = z.object({
  attributes: z.object({}).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  period: z.number().exactOptional(),
  start: z.number().exactOptional(),
  type: z.string().exactOptional(),
})

export type MaintenanceSchema = z.infer<typeof MaintenanceSchema>

export const NotificationSchema = z.object({
  always: z.boolean().exactOptional(),
  attributes: z.object({}).exactOptional(),
  calendarId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  mail: z.boolean().exactOptional(),
  sms: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  web: z.boolean().exactOptional(),
})

export type NotificationSchema = z.infer<typeof NotificationSchema>

export const NotificationTypeSchema = z.object({ type: z.string().exactOptional() })

export type NotificationTypeSchema = z.infer<typeof NotificationTypeSchema>

export const PermissionSchema = z
  .object({
    attributeId: z
      .int()
      .meta({ description: 'Computed Attribute Id, can be second parameter only' })
      .exactOptional(),
    calendarId: z
      .int()
      .meta({
        description:
          'Calendar Id, can be second parameter only and only in combination with userId',
      })
      .exactOptional(),
    deviceId: z
      .int()
      .meta({
        description: 'Device Id, can be first parameter or second only in combination with userId',
      })
      .exactOptional(),
    driverId: z
      .int()
      .meta({ description: 'Driver Id, can be second parameter only' })
      .exactOptional(),
    geofenceId: z
      .int()
      .meta({ description: 'Geofence Id, can be second parameter only' })
      .exactOptional(),
    groupId: z
      .int()
      .meta({
        description: 'Group Id, can be first parameter or second only in combination with userId',
      })
      .exactOptional(),
    managedUserId: z
      .int()
      .meta({
        description: 'User Id, can be second parameter only and only in combination with userId',
      })
      .exactOptional(),
    notificationId: z
      .int()
      .meta({ description: 'Notification Id, can be second parameter only' })
      .exactOptional(),
    userId: z.int().meta({ description: 'User Id, can be only first parameter' }).exactOptional(),
  })
  .meta({
    description:
      'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  })

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const PositionSchema = z.object({
  accuracy: z.number().exactOptional(),
  address: z.string().exactOptional(),
  altitude: z.number().exactOptional(),
  attributes: z.object({}).exactOptional(),
  course: z.number().exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  fixTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  id: z.int().exactOptional(),
  latitude: z.number().exactOptional(),
  longitude: z.number().exactOptional(),
  network: z.object({}).exactOptional(),
  outdated: z.boolean().exactOptional(),
  protocol: z.string().exactOptional(),
  serverTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  speed: z.number().meta({ description: 'in knots' }).exactOptional(),
  valid: z.boolean().exactOptional(),
})

export type PositionSchema = z.infer<typeof PositionSchema>

export const ReportStopsSchema = z.object({
  address: z.string().exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  duration: z.int().exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  engineHours: z.int().exactOptional(),
  lat: z.number().exactOptional(),
  lon: z.number().exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
})

export type ReportStopsSchema = z.infer<typeof ReportStopsSchema>

export const ReportSummarySchema = z.object({
  averageSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  distance: z.number().meta({ description: 'in meters' }).exactOptional(),
  engineHours: z.int().exactOptional(),
  maxSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
})

export type ReportSummarySchema = z.infer<typeof ReportSummarySchema>

export const ReportTripsSchema = z.object({
  averageSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  distance: z.number().meta({ description: 'in meters' }).exactOptional(),
  driverName: z.string().exactOptional(),
  driverUniqueId: z.int().exactOptional(),
  duration: z.int().exactOptional(),
  endAddress: z.string().exactOptional(),
  endLat: z.number().exactOptional(),
  endLon: z.number().exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  maxSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
  startAddress: z.string().exactOptional(),
  startLat: z.number().exactOptional(),
  startLon: z.number().exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
})

export type ReportTripsSchema = z.infer<typeof ReportTripsSchema>

export const ServerSchema = z.object({
  attributes: z.object({}).exactOptional(),
  bingKey: z.string().exactOptional(),
  coordinateFormat: z.string().exactOptional(),
  deviceReadonly: z.boolean().exactOptional(),
  forceSettings: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
  latitude: z.number().exactOptional(),
  limitCommands: z.boolean().exactOptional(),
  longitude: z.number().exactOptional(),
  map: z.string().exactOptional(),
  mapUrl: z.string().exactOptional(),
  poiLayer: z.string().exactOptional(),
  readonly: z.boolean().exactOptional(),
  registration: z.boolean().exactOptional(),
  twelveHourFormat: z.boolean().exactOptional(),
  version: z.string().exactOptional(),
  zoom: z.int().exactOptional(),
})

export type ServerSchema = z.infer<typeof ServerSchema>

export const StatisticsSchema = z.object({
  activeDevices: z.int().exactOptional(),
  activeUsers: z.int().exactOptional(),
  captureTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  messagesReceived: z.int().exactOptional(),
  messagesStored: z.int().exactOptional(),
  requests: z.int().exactOptional(),
})

export type StatisticsSchema = z.infer<typeof StatisticsSchema>

export const UserSchema = z.object({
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
  id: z.int().exactOptional(),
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
})

export type UserSchema = z.infer<typeof UserSchema>
