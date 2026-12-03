import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhookSubscriptions = os.getWebhookSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookSubscriptions = os.postWebhookSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookSubscriptionsId = os.getWebhookSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebhookSubscriptionsId = os.putWebhookSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhookSubscriptionsId = os.deleteWebhookSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookSubscriptionsIdEnable = os.postWebhookSubscriptionsIdEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookSubscriptionsIdPing = os.postWebhookSubscriptionsIdPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhookSubscriptionsOauthClients = os.getWebhookSubscriptionsOauthClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookSubscriptionsOauthClients = os.postWebhookSubscriptionsOauthClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhookSubscriptionsOauthClientsId =
  os.getWebhookSubscriptionsOauthClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhookSubscriptionsOauthClientsId =
  os.putWebhookSubscriptionsOauthClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhookSubscriptionsOauthClientsId =
  os.deleteWebhookSubscriptionsOauthClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
