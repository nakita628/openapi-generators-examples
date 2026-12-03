import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooksRegistrations = os.getWebhooksRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksRegistrations = os.postWebhooksRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksRegistrationsId = os.getWebhooksRegistrationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhooksRegistrationsId = os.deleteWebhooksRegistrationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
