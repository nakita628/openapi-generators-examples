import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Campaign = os.getV2Campaign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Campaign = os.postV2Campaign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CampaignId = os.getV2CampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CampaignId = os.deleteV2CampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2CampaignId = os.patchV2CampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CampaignIdContacts = os.getV2CampaignIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PhoneNumber = os.getV2PhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2KnowledgeBase = os.getV2KnowledgeBase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2KnowledgeBase = os.postV2KnowledgeBase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2KnowledgeBaseIdFile = os.getV2KnowledgeBaseIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2KnowledgeBaseIdFile = os.postV2KnowledgeBaseIdFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2KnowledgeBaseIdFileFileId = os.deleteV2KnowledgeBaseIdFileFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2KnowledgeBaseIdFileFileIdRetry = os.postV2KnowledgeBaseIdFileFileIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2KnowledgeBaseId = os.getV2KnowledgeBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2KnowledgeBaseId = os.deleteV2KnowledgeBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2KnowledgeBaseId = os.patchV2KnowledgeBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
