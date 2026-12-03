import { initTRPC } from '@trpc/server'
import { partnerAccountsRouter } from './partner-accounts'
import { fuotaTasksRouter } from './fuota-tasks'
import { multicastGroupsRouter } from './multicast-groups'
import { wirelessDevicesRouter } from './wireless-devices'
import { wirelessGatewaysRouter } from './wireless-gateways'
import { destinationsRouter } from './destinations'
import { deviceProfilesRouter } from './device-profiles'
import { networkAnalyzerConfigurationsRouter } from './network-analyzer-configurations'
import { serviceProfilesRouter } from './service-profiles'
import { wirelessGatewayTaskDefinitionsRouter } from './wireless-gateway-task-definitions'
import { wirelessDeviceImportTaskRouter } from './wireless-device-import-task'
import { eventConfigurationsResourceTypesRouter } from './event-configurations-resource-types'
import { logLevelsRouter } from './log-levels'
import { positionsRouter } from './positions'
import { positionConfigurationsRouter } from './position-configurations'
import { positionEstimateRouter } from './position-estimate'
import { eventConfigurationsRouter } from './event-configurations'
import { resourcePositionsRouter } from './resource-positions'
import { serviceEndpointRouter } from './service-endpoint'
import { wirelessDeviceImportTaskIdRouter } from './wireless-device-import-task-id'
import { eventConfigurationsResourceTypeRouter } from './event-configurations-resource-type'
import { tagsResourceArnRouter } from './tags-resource-arn'
import { wirelessDeviceImportTasksRouter } from './wireless-device-import-tasks'
import { wirelessSingleDeviceImportTaskRouter } from './wireless-single-device-import-task'
import { tagsResourceArnTagKeysRouter } from './tags-resource-arn-tag-keys'

const t = initTRPC.create()

export const appRouter = t.router({
  partnerAccounts: partnerAccountsRouter,
  fuotaTasks: fuotaTasksRouter,
  multicastGroups: multicastGroupsRouter,
  wirelessDevices: wirelessDevicesRouter,
  wirelessGateways: wirelessGatewaysRouter,
  destinations: destinationsRouter,
  deviceProfiles: deviceProfilesRouter,
  networkAnalyzerConfigurations: networkAnalyzerConfigurationsRouter,
  serviceProfiles: serviceProfilesRouter,
  wirelessGatewayTaskDefinitions: wirelessGatewayTaskDefinitionsRouter,
  wirelessDeviceImportTask: wirelessDeviceImportTaskRouter,
  eventConfigurationsResourceTypes: eventConfigurationsResourceTypesRouter,
  logLevels: logLevelsRouter,
  positions: positionsRouter,
  positionConfigurations: positionConfigurationsRouter,
  positionEstimate: positionEstimateRouter,
  eventConfigurations: eventConfigurationsRouter,
  resourcePositions: resourcePositionsRouter,
  serviceEndpoint: serviceEndpointRouter,
  wirelessDeviceImportTaskId: wirelessDeviceImportTaskIdRouter,
  eventConfigurationsResourceType: eventConfigurationsResourceTypeRouter,
  tagsResourceArn: tagsResourceArnRouter,
  wirelessDeviceImportTasks: wirelessDeviceImportTasksRouter,
  wirelessSingleDeviceImportTask: wirelessSingleDeviceImportTaskRouter,
  tagsResourceArnTagKeys: tagsResourceArnTagKeysRouter,
})
