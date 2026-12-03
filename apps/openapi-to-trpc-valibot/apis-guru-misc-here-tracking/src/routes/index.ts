import { initTRPC } from '@trpc/server'
import { aliasesRouter } from './aliases'
import { associationsRouter } from './associations'
import { bulkjobsRouter } from './bulkjobs'
import { c2cRouter } from './c2c'
import { deviceAssociationsRouter } from './device-associations'
import { eventsRouter } from './events'
import { geofenceAssociationsRouter } from './geofence-associations'
import { geofencesRouter } from './geofences'
import { labelsRouter } from './labels'
import { largedataRouter } from './largedata'
import { locationsRouter } from './locations'
import { metadataRouter } from './metadata'
import { notificationsRouter } from './notifications'
import { registryRouter } from './registry'
import { reportsRouter } from './reports'
import { rulesRouter } from './rules'
import { sensorsRouter } from './sensors'
import { shadowsRouter } from './shadows'
import { shipmentReportsRouter } from './shipment-reports'
import { shipmentsRouter } from './shipments'
import { tracesRouter } from './traces'
import { transitionsRouter } from './transitions'
import { usersRouter } from './users'
import { v2Router } from './v2'
import { v3Router } from './v3'

const t = initTRPC.create()

export const appRouter = t.router({
  aliases: aliasesRouter,
  associations: associationsRouter,
  bulkjobs: bulkjobsRouter,
  c2c: c2cRouter,
  deviceAssociations: deviceAssociationsRouter,
  events: eventsRouter,
  geofenceAssociations: geofenceAssociationsRouter,
  geofences: geofencesRouter,
  labels: labelsRouter,
  largedata: largedataRouter,
  locations: locationsRouter,
  metadata: metadataRouter,
  notifications: notificationsRouter,
  registry: registryRouter,
  reports: reportsRouter,
  rules: rulesRouter,
  sensors: sensorsRouter,
  shadows: shadowsRouter,
  shipmentReports: shipmentReportsRouter,
  shipments: shipmentsRouter,
  traces: tracesRouter,
  transitions: transitionsRouter,
  users: usersRouter,
  v2: v2Router,
  v3: v3Router,
})
