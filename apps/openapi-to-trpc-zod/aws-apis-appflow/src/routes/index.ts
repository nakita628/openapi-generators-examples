import { initTRPC } from '@trpc/server'
import { createConnectorProfileRouter } from './create-connector-profile'
import { createFlowRouter } from './create-flow'
import { deleteConnectorProfileRouter } from './delete-connector-profile'
import { deleteFlowRouter } from './delete-flow'
import { describeConnectorRouter } from './describe-connector'
import { describeConnectorEntityRouter } from './describe-connector-entity'
import { describeConnectorProfilesRouter } from './describe-connector-profiles'
import { describeConnectorsRouter } from './describe-connectors'
import { describeFlowRouter } from './describe-flow'
import { describeFlowExecutionRecordsRouter } from './describe-flow-execution-records'
import { listConnectorEntitiesRouter } from './list-connector-entities'
import { listConnectorsRouter } from './list-connectors'
import { listFlowsRouter } from './list-flows'
import { tagsRouter } from './tags'
import { registerConnectorRouter } from './register-connector'
import { startFlowRouter } from './start-flow'
import { stopFlowRouter } from './stop-flow'
import { unregisterConnectorRouter } from './unregister-connector'
import { updateConnectorProfileRouter } from './update-connector-profile'
import { updateConnectorRegistrationRouter } from './update-connector-registration'
import { updateFlowRouter } from './update-flow'

const t = initTRPC.create()

export const appRouter = t.router({
  createConnectorProfile: createConnectorProfileRouter,
  createFlow: createFlowRouter,
  deleteConnectorProfile: deleteConnectorProfileRouter,
  deleteFlow: deleteFlowRouter,
  describeConnector: describeConnectorRouter,
  describeConnectorEntity: describeConnectorEntityRouter,
  describeConnectorProfiles: describeConnectorProfilesRouter,
  describeConnectors: describeConnectorsRouter,
  describeFlow: describeFlowRouter,
  describeFlowExecutionRecords: describeFlowExecutionRecordsRouter,
  listConnectorEntities: listConnectorEntitiesRouter,
  listConnectors: listConnectorsRouter,
  listFlows: listFlowsRouter,
  tags: tagsRouter,
  registerConnector: registerConnectorRouter,
  startFlow: startFlowRouter,
  stopFlow: stopFlowRouter,
  unregisterConnector: unregisterConnectorRouter,
  updateConnectorProfile: updateConnectorProfileRouter,
  updateConnectorRegistration: updateConnectorRegistrationRouter,
  updateFlow: updateFlowRouter,
})
