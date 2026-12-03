import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectors = os.getConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectors = os.postConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectors = os.putConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorsIdConnector = os.getConnectorsIdConnector.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectorsIdConnector = os.putConnectorsIdConnector.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorsIdConnectorLogos = os.getConnectorsIdConnectorLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnectorsIdConnectorLogos = os.postConnectorsIdConnectorLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConnectorsIdConnectorLogos = os.putConnectorsIdConnectorLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectorsIdConnectorLogosMain = os.getConnectorsIdConnectorLogosMain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectorsIdConnectorLogosThumbnail =
  os.getConnectorsIdConnectorLogosThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectorsIdConnectorLogosIdLogo = os.putConnectorsIdConnectorLogosIdLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectorsIdConnectorLogosIdLogo =
  os.deleteConnectorsIdConnectorLogosIdLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorsIdConnectorSources = os.getConnectorsIdConnectorSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConnectorsIdConnectorSources = os.putConnectorsIdConnectorSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectorsIdConnectorSourcesIdConnectorSourceFields =
  os.getConnectorsIdConnectorSourcesIdConnectorSourceFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectorsIdConnectorSourcesIdSource =
  os.getConnectorsIdConnectorSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectorsIdConnectorSourcesIdSource =
  os.putConnectorsIdConnectorSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
