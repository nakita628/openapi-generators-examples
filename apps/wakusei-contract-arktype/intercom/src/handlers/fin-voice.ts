import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFinVoiceRegister = os.postFinVoiceRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFinVoiceCollectId = os.getFinVoiceCollectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFinVoiceExternalIdExternalId = os.getFinVoiceExternalIdExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinVoicePhoneNumberPhoneNumber = os.getFinVoicePhoneNumberPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinVoiceConversationConversationId =
  os.getFinVoiceConversationConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
