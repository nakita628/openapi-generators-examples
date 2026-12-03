import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTelephonyDeviceInfos = os.getTelephonyDeviceInfos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTelephonyTelephonyConversationId = os.getTelephonyTelephonyConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTelephonyTelephonyConversationIdJournal =
  os.getTelephonyTelephonyConversationIdJournal.handler(async ({ input }) => { throw new Error('Not implemented') })
