import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBotsBotIdApiKey = os.getBotsBotIdApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBotsBotIdApiKeyRegenerate = os.postBotsBotIdApiKeyRegenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
