import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksRegenerateTokenId = os.postWebhooksRegenerateTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksResendActivityId = os.postWebhooksResendActivityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksId = os.getWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksId = os.deleteWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWebhooksId = os.patchWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
