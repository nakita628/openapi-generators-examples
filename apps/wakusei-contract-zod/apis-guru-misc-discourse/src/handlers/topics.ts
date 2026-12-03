import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTopicsPrivateMessagesSentUsernameJson =
  os.getTopicsPrivateMessagesSentUsernameJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopicsPrivateMessagesUsernameJson = os.getTopicsPrivateMessagesUsernameJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
