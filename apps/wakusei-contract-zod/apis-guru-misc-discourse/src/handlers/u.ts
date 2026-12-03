import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUByExternalExternalIdJson = os.getUByExternalExternalIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUByExternalProviderExternalIdJson = os.getUByExternalProviderExternalIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUUsernameJson = os.getUUsernameJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUUsernameJson = os.putUUsernameJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUUsernameEmailsJson = os.getUUsernameEmailsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUUsernamePreferencesAvatarPickJson =
  os.putUUsernamePreferencesAvatarPickJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUUsernamePreferencesEmailJson = os.putUUsernamePreferencesEmailJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUUsernamePreferencesUsernameJson = os.putUUsernamePreferencesUsernameJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
