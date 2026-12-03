import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActionsBulkTelephonyCredentials = os.postActionsBulkTelephonyCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteActionsBulkTelephonyCredentials =
  os.deleteActionsBulkTelephonyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchActionsBulkTelephonyCredentials = os.patchActionsBulkTelephonyCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putActionsNetworkPreferencesSimCards = os.putActionsNetworkPreferencesSimCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionsRegisterSimCards = os.postActionsRegisterSimCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionsActionTelephonyCredentials =
  os.postActionsActionTelephonyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
