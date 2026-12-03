import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTokensToken = os.getTokensToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTokensToken = os.deleteTokensToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensTokenMember = os.getTokensTokenMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensTokenMemberField = os.getTokensTokenMemberField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTokensTokenWebhooks = os.getTokensTokenWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTokensTokenWebhooks = os.postTokensTokenWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTokensTokenWebhooks = os.putTokensTokenWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensTokenWebhooksIdWebhook = os.getTokensTokenWebhooksIdWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTokensTokenWebhooksIdWebhook = os.deleteTokensTokenWebhooksIdWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTokensTokenField = os.getTokensTokenField.handler(async ({ input }) => { throw new Error('Not implemented') })
