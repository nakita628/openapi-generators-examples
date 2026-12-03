import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateConfigurationSetSendingEnabled =
  os.getActionUpdateConfigurationSetSendingEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateConfigurationSetSendingEnabled =
  os.postActionUpdateConfigurationSetSendingEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
