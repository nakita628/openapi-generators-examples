import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectorApis = os.getConnectorApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorApisId = os.getConnectorApisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorApisIdResourcesResourceId =
  os.getConnectorApisIdResourcesResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorApisIdResourcesResourceIdCoverage =
  os.getConnectorApisIdResourcesResourceIdCoverage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorConnectors = os.getConnectorConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorConnectorsId = os.getConnectorConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorConnectorsIdDocsDocId = os.getConnectorConnectorsIdDocsDocId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectorConnectorsIdResourcesResourceId =
  os.getConnectorConnectorsIdResourcesResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
