import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataConnectors = os.getDataConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataConnectors = os.postDataConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataConnectorsId = os.getDataConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataConnectorsId = os.deleteDataConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDataConnectorsId = os.patchDataConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataConnectorsDataConnectorIdExecutionResults =
  os.getDataConnectorsDataConnectorIdExecutionResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataConnectorsDataConnectorIdExecutionResultsId =
  os.getDataConnectorsDataConnectorIdExecutionResultsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataConnectorsIdVersions = os.getDataConnectorsIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataConnectorsIdVersionsVersionId = os.getDataConnectorsIdVersionsVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDataConnectorsIdVersionsVersionId =
  os.patchDataConnectorsIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
