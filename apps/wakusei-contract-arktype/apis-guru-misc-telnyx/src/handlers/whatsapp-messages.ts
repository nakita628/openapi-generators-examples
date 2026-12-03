import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWhatsappMessages = os.postWhatsappMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWhatsappMessagesMessageId = os.patchWhatsappMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
