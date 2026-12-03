import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPartnerSettings = os.getPartnerSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPartnerSettingsNewRelic = os.getPartnerSettingsNewRelic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPartnerSettingsNewRelic = os.patchPartnerSettingsNewRelic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
