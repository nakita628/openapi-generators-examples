import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExtensionsTransactions = os.getExtensionsTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExtensionsConfigurations = os.getExtensionsConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putExtensionsConfigurations = os.putExtensionsConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putExtensionsRequiredConfiguration = os.putExtensionsRequiredConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExtensionsPubsub = os.postExtensionsPubsub.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensionsLive = os.getExtensionsLive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensionsJwtSecrets = os.getExtensionsJwtSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensionsJwtSecrets = os.postExtensionsJwtSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensionsChat = os.postExtensionsChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensions = os.getExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensionsReleased = os.getExtensionsReleased.handler(async ({ input }) => { throw new Error('Not implemented') })
