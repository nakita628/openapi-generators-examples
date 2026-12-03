import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstance = os.getInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInstance = os.patchInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInstanceRestrictions = os.patchInstanceRestrictions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstanceProtect = os.getInstanceProtect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInstanceProtect = os.patchInstanceProtect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstanceCommunication = os.getInstanceCommunication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInstanceCommunication = os.patchInstanceCommunication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstanceOauthApplicationSettings = os.getInstanceOauthApplicationSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInstanceOauthApplicationSettings =
  os.patchInstanceOauthApplicationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstanceChangeDomain = os.postInstanceChangeDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstanceOrganizationSettings = os.getInstanceOrganizationSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInstanceOrganizationSettings = os.patchInstanceOrganizationSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
