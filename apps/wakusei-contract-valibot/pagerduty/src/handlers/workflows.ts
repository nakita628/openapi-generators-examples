import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflowsIntegrations = os.getWorkflowsIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsIntegrationsId = os.getWorkflowsIntegrationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkflowsIntegrationsConnections = os.getWorkflowsIntegrationsConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkflowsIntegrationsIntegrationIdConnections =
  os.getWorkflowsIntegrationsIntegrationIdConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowsIntegrationsIntegrationIdConnections =
  os.postWorkflowsIntegrationsIntegrationIdConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsIntegrationsIntegrationIdConnectionsId =
  os.getWorkflowsIntegrationsIntegrationIdConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsIntegrationsIntegrationIdConnectionsId =
  os.deleteWorkflowsIntegrationsIntegrationIdConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWorkflowsIntegrationsIntegrationIdConnectionsId =
  os.patchWorkflowsIntegrationsIntegrationIdConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
