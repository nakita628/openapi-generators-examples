import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSystemConsoleBundlesName = os.postSystemConsoleBundlesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemConsoleBundlesNameJson = os.getSystemConsoleBundlesNameJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemConsoleConfigMgr = os.getSystemConsoleConfigMgr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler =
  os.postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction =
  os.postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemConsoleStatusProductinfoJson =
  os.getSystemConsoleStatusProductinfoJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemHealth = os.getSystemHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
