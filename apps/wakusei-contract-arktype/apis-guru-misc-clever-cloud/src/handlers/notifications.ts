import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationsEmailhooksOwnerId = os.getNotificationsEmailhooksOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsEmailhooksOwnerId = os.postNotificationsEmailhooksOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationsEmailhooksOwnerIdId = os.putNotificationsEmailhooksOwnerIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationsEmailhooksOwnerIdId =
  os.deleteNotificationsEmailhooksOwnerIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsInfoEvents = os.getNotificationsInfoEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsInfoWebhookformats = os.getNotificationsInfoWebhookformats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsWebhooksOwnerId = os.getNotificationsWebhooksOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsWebhooksOwnerId = os.postNotificationsWebhooksOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationsWebhooksOwnerIdId = os.putNotificationsWebhooksOwnerIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationsWebhooksOwnerIdId = os.deleteNotificationsWebhooksOwnerIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
