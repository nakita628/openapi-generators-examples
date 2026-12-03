import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2TeamsTeamIdFolders = os.getV2TeamsTeamIdFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FoldersFolderIdFolders = os.getV2FoldersFolderIdFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FoldersFolderIdFiles = os.getV2FoldersFolderIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FoldersFolderIdMeta = os.getV2FoldersFolderIdMeta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Webhooks = os.getV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Webhooks = os.postV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WebhooksWebhookId = os.getV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2WebhooksWebhookId = os.putV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WebhooksWebhookId = os.deleteV2WebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TeamsTeamIdWebhooks = os.getV2TeamsTeamIdWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WebhooksWebhookIdRequests = os.getV2WebhooksWebhookIdRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
