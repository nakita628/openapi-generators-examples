import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSsoConfig = os.getSsoConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSsoConfig = os.postSsoConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSsoConfigSsoConfigId = os.deleteSsoConfigSsoConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSsoLogin = os.postSsoLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
