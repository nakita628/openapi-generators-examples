import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhookExampleAlarm = os.postWebhookExampleAlarm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookExampleAssetRaw = os.postWebhookExampleAssetRaw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleAudit = os.postWebhookExampleAudit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookExampleClientJoin = os.postWebhookExampleClientJoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleClientSessions = os.postWebhookExampleClientSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleDeviceEvents = os.postWebhookExampleDeviceEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleDeviceUpdowns = os.postWebhookExampleDeviceUpdowns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleDiscoveredRawRssi = os.postWebhookExampleDiscoveredRawRssi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleLocation = os.postWebhookExampleLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleOccupancyAlerts = os.postWebhookExampleOccupancyAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExamplePing = os.postWebhookExamplePing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookExampleSdkclientScanData = os.postWebhookExampleSdkclientScanData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhookExampleZone = os.postWebhookExampleZone.handler(async ({ input }) => { throw new Error('Not implemented') })
