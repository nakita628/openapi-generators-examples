import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviders = os.getProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersIdConnectorConnections = os.getProvidersIdConnectorConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersIdConnectorLogos = os.getProvidersIdConnectorLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersIdConnectorLogosMain = os.getProvidersIdConnectorLogosMain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersIdConnectorLogosThumbnail =
  os.getProvidersIdConnectorLogosThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersIdConnectorSources = os.getProvidersIdConnectorSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersIdConnectorSourcesIdConnectorSourceFields =
  os.getProvidersIdConnectorSourcesIdConnectorSourceFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersIdConnectorSourcesIdSource =
  os.getProvidersIdConnectorSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersIdProvider = os.getProvidersIdProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
