import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimCards = os.getSimCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardsActionsValidateRegistrationCodes =
  os.postSimCardsActionsValidateRegistrationCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimCardsId = os.getSimCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSimCardsId = os.deleteSimCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSimCardsId = os.patchSimCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardsIdActionsDisable = os.postSimCardsIdActionsDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimCardsIdActionsEnable = os.postSimCardsIdActionsEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimCardsIdActionsSetStandby = os.postSimCardsIdActionsSetStandby.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSimCardsSimCardIdNetworkPreferences =
  os.getSimCardsSimCardIdNetworkPreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSimCardsSimCardIdNetworkPreferences =
  os.putSimCardsSimCardIdNetworkPreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSimCardsSimCardIdNetworkPreferences =
  os.deleteSimCardsSimCardIdNetworkPreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimCardsSimCardIdPublicIp = os.getSimCardsSimCardIdPublicIp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimCardsSimCardIdPublicIp = os.postSimCardsSimCardIdPublicIp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSimCardsSimCardIdPublicIp = os.deleteSimCardsSimCardIdPublicIp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSimCardsSimCardIdWirelessConnectivityLogs =
  os.getSimCardsSimCardIdWirelessConnectivityLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
