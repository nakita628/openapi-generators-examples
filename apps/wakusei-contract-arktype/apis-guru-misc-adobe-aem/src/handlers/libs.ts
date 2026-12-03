import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLibsGraniteCoreContentLoginHtml = os.getLibsGraniteCoreContentLoginHtml.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLibsGraniteSecurityPostAuthorizables =
  os.postLibsGraniteSecurityPostAuthorizables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibsGraniteSecurityPostSslSetupHtml =
  os.postLibsGraniteSecurityPostSslSetupHtml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibsGraniteSecurityPostTruststore =
  os.postLibsGraniteSecurityPostTruststore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibsGraniteSecurityTruststoreJson = os.getLibsGraniteSecurityTruststoreJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLibsReplicationTreeactivationHtml =
  os.postLibsReplicationTreeactivationHtml.handler(async ({ input }) => { throw new Error('Not implemented') })
