import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AppConnectorReportStatus = os.postV1AppConnectorReportStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppConnectorResolveInstanceConfig =
  os.getV1AppConnectorResolveInstanceConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppConnections = os.getV1ParentAppConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentAppConnections = os.postV1ParentAppConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentAppConnectionsResolve = os.getV1ParentAppConnectionsResolve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentAppConnectors = os.getV1ParentAppConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAppConnectors = os.postV1ParentAppConnectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentAppGateways = os.getV1ParentAppGateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAppGateways = os.postV1ParentAppGateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
