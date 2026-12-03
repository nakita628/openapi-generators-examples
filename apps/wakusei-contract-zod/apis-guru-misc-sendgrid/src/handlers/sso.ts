import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSsoCertificates = os.postSsoCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSsoCertificatesCertId = os.getSsoCertificatesCertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSsoCertificatesCertId = os.deleteSsoCertificatesCertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSsoCertificatesCertId = os.patchSsoCertificatesCertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSsoIntegrations = os.getSsoIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSsoIntegrations = os.postSsoIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSsoIntegrationsId = os.getSsoIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSsoIntegrationsId = os.deleteSsoIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSsoIntegrationsId = os.patchSsoIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSsoIntegrationsIntegrationIdCertificates =
  os.getSsoIntegrationsIntegrationIdCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSsoTeammates = os.postSsoTeammates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSsoTeammatesUsername = os.patchSsoTeammatesUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
