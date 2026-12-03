import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrationsGrafanaStatus = os.getIntegrationsGrafanaStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsGrafanaFolders = os.getIntegrationsGrafanaFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsGrafanaDashboardsUid = os.getIntegrationsGrafanaDashboardsUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
